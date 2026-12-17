import {mkdtemp, readFile, readdir, rename, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import react from '@vitejs/plugin-react';
import {build} from 'vite';

const repository = fileURLToPath(new URL('..', import.meta.url));
const source = join(repository, 'design-system');
const variants = {
  default: {
    entry: 'index.html',
    output: 'design-system.html',
    command: 'npm run designsystem:build',
  },
  atkinson: {
    entry: 'atkinson.html',
    output: 'design-system-atkinson.html',
    command: 'npm run designsystem:build:atkinson',
  },
};
const variantName = process.argv[2] ?? 'default';
const variant = variants[variantName];
if (!variant) {
  throw new Error(
    `Unbekannte Variante "${variantName}". Erlaubt: ${Object.keys(variants).join(', ')}.`,
  );
}
const destination = resolve(repository, variant.output);
const temporaryOutput = `${destination}.tmp`;
const staged = await mkdtemp(join(tmpdir(), 'datenwerkstatt-designsystem-'));

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

try {
  await build({
    configFile: false,
    root: source,
    base: './',
    plugins: [react()],
    logLevel: 'warn',
    build: {
      outDir: staged,
      emptyOutDir: true,
      assetsInlineLimit: 1_000_000,
      cssCodeSplit: false,
      modulePreload: false,
      rollupOptions: {input: join(source, variant.entry)},
    },
  });

  const assetDirectory = join(staged, 'assets');
  const assetFiles = await readdir(assetDirectory);
  const script = assetFiles.find((name) => name.endsWith('.js'));
  const stylesheet = assetFiles.find((name) => name.endsWith('.css'));
  if (!script || !stylesheet || assetFiles.length !== 2) {
    throw new Error(
      `Unerwartete Build-Ausgabe: ${assetFiles.join(', ') || 'keine Dateien im assets-Ordner'}`,
    );
  }

  let html = await readFile(join(staged, variant.entry), 'utf8');
  const javascript = await readFile(join(assetDirectory, script), 'utf8');
  const styles = await readFile(join(assetDirectory, stylesheet), 'utf8');

  const scriptPattern = new RegExp(
    `<script\\b[^>]*\\bsrc="[^"]*${escapeRegExp(script)}"[^>]*></script>`,
  );
  if (!scriptPattern.test(html)) throw new Error('Das erzeugte Skript-Tag wurde nicht gefunden.');
  html = html.replace(
    scriptPattern,
    () => `<script type="module">\n${javascript.replace(/<\/script/gi, '<\\/script')}\n</script>`,
  );

  const stylesheetPattern = new RegExp(
    `<link\\b[^>]*\\bhref="[^"]*${escapeRegExp(stylesheet)}"[^>]*>`,
  );
  if (!stylesheetPattern.test(html)) {
    throw new Error('Das erzeugte Stylesheet-Tag wurde nicht gefunden.');
  }
  html = html.replace(stylesheetPattern, () => `<style>\n${styles}\n</style>`);

  const remainingReferences = [
    /<script\b[^>]*\bsrc=/i.test(html) ? 'Skript mit src' : '',
    /<link\b[^>]*\brel=["']stylesheet["']/i.test(html) ? 'Stylesheet-Verweis' : '',
    /<link\b[^>]*\brel=["']modulepreload["']/i.test(html) ? 'Modul-Preload' : '',
    html.includes('./assets/') ? './assets/-Pfad' : '',
  ].filter(Boolean);
  if (remainingReferences.length) {
    throw new Error(
      `Die erzeugte HTML-Datei enthält noch Verweise auf separate Assets: ${remainingReferences.join(', ')}.`,
    );
  }

  html = html.replace(
    /^<!doctype html>/i,
    `<!doctype html>\n<!-- Erzeugt mit \`${variant.command}\` aus design-system/. Nicht direkt bearbeiten. -->`,
  );
  if (!html.endsWith('\n')) html += '\n';

  await writeFile(temporaryOutput, html, 'utf8');
  await rename(temporaryOutput, destination);
  console.log(`${variant.output} erzeugt (${Math.round(Buffer.byteLength(html) / 1024)} KB).`);
} finally {
  await rm(temporaryOutput, {force: true});
  await rm(staged, {recursive: true, force: true});
}
