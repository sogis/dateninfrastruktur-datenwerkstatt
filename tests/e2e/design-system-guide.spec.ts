import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {test, expect} from '@playwright/test';

const references = [
  {
    file: 'design-system.html',
    uiFont: 'Source Sans 3',
    title: 'Designsystem der Datenwerkstatt',
  },
  {
    file: 'design-system-atkinson.html',
    uiFont: 'Atkinson Hyperlegible Next',
    title: 'Designsystem der Datenwerkstatt – Atkinson Hyperlegible Next',
  },
] as const;

for (const reference of references) {
  const guideUrl = pathToFileURL(resolve(reference.file)).href;
  test(`Designsystem-Referenz (${reference.uiFont}): statische Einzeldatei, vollständig und bedienbar`, async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const requests: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') pageErrors.push(message.text());
    });
    page.on('request', (request) => requests.push(request.url()));

    await page.goto(guideUrl);
    await page.evaluate(() => document.fonts.ready);

    expect(requests).toEqual([guideUrl]);
    await expect(page).toHaveTitle(reference.title);
    await expect(page.locator('script[src], link[rel="stylesheet"]')).toHaveCount(0);
    await expect(page.getByRole('heading', {level: 1})).toHaveCount(1);
    await expect(
      page.getByRole('heading', {level: 1, name: 'Designsystem im Überblick'}),
    ).toBeVisible();
    await expect(page.locator('.guide-section')).toHaveCount(8);
    expect(
      await page.evaluate(
        (font) =>
          [...document.fonts].some(
            (face) => face.family.includes(font) && face.status === 'loaded',
          ),
        reference.uiFont,
      ),
    ).toBe(true);
    expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain(
      reference.uiFont,
    );
    expect(
      await page.evaluate(() =>
        [...document.fonts].some(
          (face) => face.family.includes('JetBrains Mono') && face.status === 'loaded',
        ),
      ),
    ).toBe(true);

    const missingAnchors = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .map((link) => link.getAttribute('href')!)
        .filter((href) => !document.querySelector(href)),
    );
    expect(missingAnchors).toEqual([]);

    const menuButton = page.getByRole('button', {name: 'Exportieren', exact: true});
    await menuButton.focus();
    await page.keyboard.press('Enter');
    await expect(
      page.getByRole('menuitem', {name: 'Als CSV exportieren', exact: true}),
    ).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('action-status')).toContainText('Als CSV exportiert');
    await expect(menuButton).toBeFocused();

    const splitMain = page.getByRole('button', {name: 'CSV exportieren', exact: true});
    await splitMain.click();
    await expect(page.getByRole('menu')).toHaveCount(0);
    await expect(page.getByTestId('action-status')).toContainText('Als CSV exportiert');
    const splitArrow = page.getByRole('button', {name: 'Weitere Exportformate', exact: true});
    await splitArrow.focus();
    await page.keyboard.press('ArrowDown');
    await expect(
      page.getByRole('menuitem', {name: 'Als Parquet exportieren', exact: true}),
    ).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(splitArrow).toBeFocused();

    const dialogOpener = page.getByRole('button', {name: 'Dialog öffnen', exact: true});
    await dialogOpener.click();
    const dialog = page.getByRole('dialog', {name: 'Beispielprojekt duplizieren'});
    await expect(dialog).toBeVisible();
    for (let step = 0; step < 8; step++) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(
        true,
      );
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(dialogOpener).toBeFocused();

    const noticeText = page.getByText(/Ein Teil der Datei konnte nicht gelesen werden/);
    await expect(noticeText).toBeVisible();
    await page.getByRole('button', {name: 'Hinweis schliessen', exact: true}).click();
    await expect(noticeText).toHaveCount(0);
    await expect(page.getByRole('button', {name: 'Hinweis erneut anzeigen'})).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(noticeText).toBeVisible();

    await page.setViewportSize({width: 1280, height: 800});
    await page.goto(guideUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );

    await page.setViewportSize({width: 320, height: 800});
    await page.goto(guideUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const tableRegion = page.getByRole('region', {name: 'Beispieltabelle mit Projekten'});
    expect(
      await tableRegion.evaluate(
        (element) =>
          element.classList.contains('guide-table-scroll') &&
          element.scrollWidth > element.clientWidth,
      ),
    ).toBe(true);

    expect(pageErrors).toEqual([]);
    expect(requests.every((url) => url === guideUrl)).toBe(true);
  });
}
