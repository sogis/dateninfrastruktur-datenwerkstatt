import {useRef, useState, type ReactNode} from 'react';
import {ActionMenu, MenuButton, SplitButton} from '../src/ui/ActionMenu';
import {Brand} from '../src/ui/Brand';
import {
  ActionGroup,
  ActionStatus,
  Button,
  EmptyState,
  FormField,
  IconButton,
  Input,
  Notice,
  Select,
  StatusBadge,
  Textarea,
  Toolbar,
} from '../src/ui/Controls';
import type {IconName} from '../src/ui/Icon';
import {Modal} from '../src/ui/Modal';
import {NavigationItem} from '../src/ui/NavigationItem';

const contents = [
  ['farben', 'Farben'],
  ['typografie', 'Typografie'],
  ['abstand-form', 'Abstand und Form'],
  ['aktionen', 'Aktionen'],
  ['formulare', 'Formulare'],
  ['status', 'Status und Hinweise'],
  ['tabellen', 'Tabellen'],
  ['navigation-dialoge', 'Navigation und Dialoge'],
] as const;

const colorGroups = [
  {
    title: 'Flächen und Text',
    description:
      'Weisse Arbeitsflächen, zurückhaltende Funktionsflächen und klar erkennbare Konturen.',
    tokens: [
      '--dw-surface',
      '--dw-surface-subtle',
      '--dw-surface-neutral',
      '--dw-text',
      '--dw-text-secondary',
      '--dw-border-subtle',
      '--dw-border-control',
      '--dw-disabled-bg',
      '--dw-disabled-text',
    ],
  },
  {
    title: 'Aktion, Auswahl und Fokus',
    description:
      'Die Aktionsfarbe bleibt sparsam. Auswahl und Tastaturfokus behalten eigene Rollen.',
    tokens: [
      '--dw-action-bg',
      '--dw-action-bg-hover',
      '--dw-action-bg-pressed',
      '--dw-action-fg',
      '--dw-selection-bg',
      '--dw-selection-border',
      '--dw-focus-ring',
    ],
  },
  {
    title: 'Status',
    description: 'Jede Bedeutung hat ein eigenes Farbpaar und wird zusätzlich mit Text benannt.',
    tokens: [
      '--dw-info-fg',
      '--dw-info-bg',
      '--dw-success-fg',
      '--dw-success-bg',
      '--dw-warning-fg',
      '--dw-warning-bg',
      '--dw-error-fg',
      '--dw-error-bg',
    ],
  },
  {
    title: 'Datentypen',
    description:
      'Kennzeichnung in Tabellen und Spaltenlisten; der ausgeschriebene Typ bleibt sichtbar.',
    tokens: [
      '--dw-type-numeric-fg',
      '--dw-type-numeric-bg',
      '--dw-type-text-fg',
      '--dw-type-text-bg',
      '--dw-type-boolean-fg',
      '--dw-type-boolean-bg',
      '--dw-type-other-fg',
      '--dw-type-other-bg',
    ],
  },
] as const;

const typeSpecimens = [
  {
    name: 'Seitentitel',
    specification: '28 px, Gewicht 600, Zeilenhöhe 1.25',
    sample: 'Projektübersicht',
    className: 'guide-type-page-title',
  },
  {
    name: 'Abschnittstitel',
    specification: '20 px, Gewicht 600, Zeilenhöhe 1.4',
    sample: 'Gespeicherte Analysen',
    className: 'guide-type-section-title',
  },
  {
    name: 'Produktname im Kopf',
    specification: '18 px, Gewicht 500, Zeilenhöhe 1.4',
    sample: 'Datenwerkstatt',
    className: 'guide-type-product',
  },
  {
    name: 'Standardtext',
    specification: '16 px, Gewicht 400, Zeilenhöhe 1.5',
    sample: 'Die Daten bleiben in diesem Browser gespeichert.',
    className: 'guide-type-body',
  },
  {
    name: 'Navigation',
    specification: '14 px, Gewicht 500, Zeilenhöhe 1.4',
    sample: 'Übersicht',
    className: 'guide-type-nav',
  },
  {
    name: 'Formularlabel',
    specification: '14 px, Gewicht 500, Zeilenhöhe 1.42857143',
    sample: 'Projektname',
    className: 'guide-type-label',
  },
  {
    name: 'Hilfetext',
    specification: '14 px, Gewicht 400, Zeilenhöhe 1.5',
    sample: 'Ein eindeutiger Name für das Projekt.',
    className: 'guide-type-hint',
  },
  {
    name: 'Standardbutton',
    specification: '16 px, Gewicht 500, Zeilenhöhe 1.25',
    sample: 'Änderungen speichern',
    className: 'guide-type-button',
  },
  {
    name: 'Kompakter Button',
    specification: '14 px, Gewicht 500, Zeilenhöhe 1.3',
    sample: 'Ausführen',
    className: 'guide-type-button-compact',
  },
  {
    name: 'Tabellenkopf',
    specification: '14 px, Gewicht 600, Zeilenhöhe 1.4',
    sample: 'Zuletzt bearbeitet',
    className: 'guide-type-table-head',
  },
  {
    name: 'Metadaten und Statusbadge',
    specification: '12 px, Gewicht 400, Zeilenhöhe 1.5',
    sample: 'Revision 56',
    className: 'guide-type-meta',
  },
] as const;

const spacingSteps = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16] as const;

const projects = [
  {
    name: 'Bevölkerungsstatistik',
    datasets: 3,
    analyses: 4,
    identifier: '00123',
    updatedAt: '2026-10-20T20:35:31+02:00',
    updatedLabel: '20.10.2026, 20:35',
  },
  {
    name: 'Schulstandorte',
    datasets: 0,
    analyses: 0,
    identifier: '00087',
    updatedAt: '2026-10-18T09:12:04+02:00',
    updatedLabel: '18.10.2026, 09:12',
  },
  {
    name: 'Leerstandsflächen',
    datasets: 1,
    analyses: null,
    identifier: '00410',
    updatedAt: '2026-10-15T16:02:48+02:00',
    updatedLabel: '15.10.2026, 16:02',
  },
] as const;

const navigationItems: {label: string; icon: IconName; href: string; current?: boolean}[] = [
  {label: 'Übersicht', icon: 'folder2-open', href: '#guide-main', current: true},
  {label: 'Daten', icon: 'table', href: '#tabellen'},
  {label: 'SQL', icon: 'database', href: '#typografie'},
  {label: 'R', icon: 'bar-chart-line', href: '#tabellen'},
];

function tokenValue(token: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
}

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="guide-section" aria-labelledby={`${id}-title`} id={id}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="guide-section-intro">{intro}</p>
      {children}
    </section>
  );
}

function Example({
  title,
  description,
  children,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="guide-example">
      <h3>{title}</h3>
      {description && <p className="guide-example-description">{description}</p>}
      {children}
    </div>
  );
}

function Variant({name, children}: {name: string; children: ReactNode}) {
  return (
    <div className="guide-variant">
      <span className="guide-variant-name">{name}</span>
      {children}
    </div>
  );
}

export function Guide({
  fontName = 'Source Sans 3',
  variantLabel,
}: {
  fontName?: string;
  variantLabel?: string;
}) {
  const [lastAction, setLastAction] = useState('Noch keine Beispielaktion ausgewählt.');
  const [selected, setSelected] = useState(true);
  const [noticeVisible, setNoticeVisible] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStatus, setDialogStatus] = useState('Kein Dialog geöffnet.');
  const [tableAction, setTableAction] = useState('Noch keine Tabellenaktion ausgewählt.');
  const noticeTrigger = useRef<HTMLButtonElement>(null);

  const announce = (label: string) =>
    setLastAction(
      `Beispielaktion «${label}» gewählt. Es wurden keine Daten gespeichert oder geändert.`,
    );
  const announceTable = (label: string) =>
    setTableAction(
      `Beispielaktion «${label}» gewählt. Es wurden keine Daten gespeichert oder geändert.`,
    );

  return (
    <>
      <a className="guide-skip-link" href="#guide-main">
        Zum Inhalt springen
      </a>
      <header className="app-header guide-header">
        <a className="brand" href="./">
          <Brand config={{productName: 'Datenwerkstatt'}} />
        </a>
        <span className="guide-header-note">Designsystem</span>
      </header>
      <div className="guide-shell">
        <aside className="guide-aside">
          <nav className="guide-toc" aria-label="Inhalt dieser Seite">
            <p className="guide-toc-title">Inhalt</p>
            <ol>
              {contents.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <main className="guide-main" id="guide-main" tabIndex={-1}>
          <div className="guide-intro">
            <p className="guide-kicker">
              {variantLabel ? `Visuelle Referenz, ${variantLabel}` : 'Visuelle Referenz'}
            </p>
            <h1>Designsystem im Überblick</h1>
            <p className="guide-lead">
              Die zentralen Bausteine der Datenwerkstatt im direkten Vergleich: Farben, Schrift,
              Abstände, Bedienelemente, Formulare, Zustände und Navigation.
            </p>
            <p className="guide-scope">
              Diese Seite verwendet die echten Tokens und Komponenten der Anwendung. Sie ist eine
              lokale Entwicklungshilfe: Es werden keine Projekte gespeichert, und weder DuckDB noch
              webR werden gestartet.
            </p>
          </div>

          <Section
            id="farben"
            title="Farben"
            intro="Alle Muster stammen aus den semantischen Tokens des Standardthemes. Der angezeigte Farbwert wird direkt aus dem jeweiligen Token gelesen."
          >
            {colorGroups.map((group) => (
              <div className="guide-token-group" key={group.title}>
                <h3>{group.title}</h3>
                <p className="guide-example-description">{group.description}</p>
                <ul className="guide-swatches">
                  {group.tokens.map((token) => (
                    <li className="guide-swatch" key={token}>
                      <span
                        className="guide-swatch-chip"
                        style={{background: `var(${token})`}}
                        aria-hidden="true"
                      />
                      <code>{token}</code>
                      <span>{tokenValue(token)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section
            id="typografie"
            title="Typografie"
            intro={`${fontName} wird lokal als Variable Font ausgeliefert; Code und Zahlen verwenden JetBrains Mono. Die Beispiele zeigen die vorgesehenen Grössen, Gewichte und Zeilenhöhen.`}
          >
            <Example title="Schriftgrössen und Rollen">
              <ul className="guide-type-list">
                {typeSpecimens.map((specimen) => (
                  <li className="guide-type-row" key={specimen.name}>
                    <div className="guide-type-info">
                      <strong>{specimen.name}</strong>
                      <span>{specimen.specification}</span>
                    </div>
                    <p className={`guide-type-sample ${specimen.className}`}>{specimen.sample}</p>
                  </li>
                ))}
              </ul>
            </Example>
            <Example
              title="Code und Zahlen"
              description="Code darf horizontal scrollen und wird nicht typografisch umgeschrieben. Zahlenkolonnen verwenden tabellarische Ziffern."
            >
              <pre className="guide-code">
                <code>{`SELECT ort, count(*) AS anzahl
FROM schulstandorte
GROUP BY ort
ORDER BY anzahl DESC;`}</code>
              </pre>
              <dl className="guide-number-list">
                <div>
                  <dt>Zeilen</dt>
                  <dd>1 248</dd>
                </div>
                <div>
                  <dt>Spalten</dt>
                  <dd>6</dd>
                </div>
                <div>
                  <dt>Laufzeit</dt>
                  <dd>53 ms</dd>
                </div>
              </dl>
            </Example>
          </Section>

          <Section
            id="abstand-form"
            title="Abstand und Form"
            intro="Das Abstandsraster beginnt bei 4 px. Konturen gliedern, ohne die Arbeitsfläche zu überladen; Schatten bleiben schwebenden Elementen vorbehalten."
          >
            <Example
              title="Abstandsraster"
              description="Die Balkenlänge entspricht dem jeweiligen Abstandstoken."
            >
              <ul className="guide-space-list">
                {spacingSteps.map((step) => {
                  const token = `--dw-space-${step}`;
                  return (
                    <li className="guide-space-row" key={step}>
                      <span className="guide-space-label">
                        <code>{token}</code>
                        <span>{tokenValue(token)}</span>
                      </span>
                      <span className="guide-space-track" aria-hidden="true">
                        <span className="guide-space-bar" style={{width: `var(${token})`}} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Example>
            <Example title="Masse und Kanten">
              <dl className="guide-metrics">
                <div>
                  <dt>Standardcontrol</dt>
                  <dd>mindestens 40 px hoch</dd>
                </div>
                <div>
                  <dt>Kompaktes Control</dt>
                  <dd>mindestens 32 px hoch</dd>
                </div>
                <div>
                  <dt>Bedienziel bei Touch</dt>
                  <dd>mindestens 44 × 44 px</dd>
                </div>
                <div>
                  <dt>Radius</dt>
                  <dd>4 px</dd>
                </div>
                <div>
                  <dt>Kontur</dt>
                  <dd>1 px</dd>
                </div>
                <div>
                  <dt>Fokus</dt>
                  <dd>3 px Ring mit 2 px Abstand</dd>
                </div>
              </dl>
              <p className="guide-focus-note">
                Mit der Tab-Taste wird der Fokusring an jedem bedienbaren Element sichtbar.{' '}
                <a href="#aktionen">Zu den Aktionen</a>
              </p>
            </Example>
          </Section>

          <Section
            id="aktionen"
            title="Aktionen"
            intro="Gewichtung und Bedeutung sind unabhängig voneinander. Pro zusammengehörigem Entscheidungskontext gibt es höchstens eine führende Aktion."
          >
            <Example title="Textlink">
              <p>
                Ein Link im Fliesstext bleibt immer unterstrichen, auch ohne Hover. Ein Beispiel
                führt <a href="#formulare">zu den Formularfeldern</a>.
              </p>
            </Example>
            <Example
              title="Gewichtung und Bedeutung"
              description="Die Beschriftungen sind Beispiele für ihren Kontext. Entscheidend ist die Kombination aus Gewichtung und Bedeutung."
            >
              <div className="guide-variant-group">
                <h4>Normale Aktionen</h4>
                <div className="guide-variant-grid">
                  <Variant name="Primary">
                    <Button variant="primary" onClick={() => announce('Speichern')}>
                      Speichern
                    </Button>
                  </Variant>
                  <Variant name="Secondary">
                    <Button onClick={() => announce('Vorschau')}>Vorschau</Button>
                  </Variant>
                  <Variant name="Tertiary">
                    <Button variant="tertiary" onClick={() => announce('Abbrechen')}>
                      Abbrechen
                    </Button>
                  </Variant>
                </div>
              </div>
              <div className="guide-variant-group">
                <h4>Destruktive Aktionen</h4>
                <div className="guide-variant-grid">
                  <Variant name="Primary mit Danger">
                    <Button
                      variant="primary"
                      tone="danger"
                      onClick={() => announce('Endgültig löschen')}
                    >
                      Endgültig löschen
                    </Button>
                  </Variant>
                  <Variant name="Secondary mit Danger">
                    <Button tone="danger" onClick={() => announce('Projekt löschen')}>
                      Projekt löschen
                    </Button>
                  </Variant>
                  <Variant name="Tertiary mit Danger">
                    <Button
                      variant="tertiary"
                      tone="danger"
                      onClick={() => announce('Änderungen verwerfen')}
                    >
                      Änderungen verwerfen
                    </Button>
                  </Variant>
                </div>
              </div>
            </Example>
            <Example
              title="Zustände"
              description="Hover und Gedrückt entstehen direkt am Control. Die ausgewählte Schaltfläche bleibt ein Umschalter mit aria-pressed."
            >
              <ActionGroup>
                <Button disabled>Deaktiviert</Button>
                <Button variant="tertiary" disabled>
                  Deaktiviert, ohne Kontur
                </Button>
                <Button busy busyLabel="Wird gespeichert …">
                  Speichern
                </Button>
                <Button
                  aria-pressed={selected}
                  onClick={() => {
                    setSelected((value) => !value);
                    announce(selected ? 'Auswahl aufgehoben' : 'Auswahl gesetzt');
                  }}
                >
                  Datenansicht
                </Button>
                <IconButton
                  icon="gear"
                  label="Optionen öffnen"
                  tooltip="Optionen der Arbeitsfläche"
                  onClick={() => announce('Optionen geöffnet')}
                />
              </ActionGroup>
            </Example>
            <Example
              title="Kompakte Werkzeugleiste"
              description="Kompakte Controls sind mindestens 32 px hoch und für dichte Arbeitsbereiche gedacht."
            >
              <Toolbar className="guide-toolbar">
                <Button
                  size="compact"
                  variant="primary"
                  icon="play-fill"
                  onClick={() => announce('Ausführen')}
                >
                  Ausführen
                </Button>
                <Button size="compact" onClick={() => announce('Speichern')}>
                  Speichern
                </Button>
                <Button size="compact" variant="tertiary" disabled>
                  Deaktiviert
                </Button>
              </Toolbar>
            </Example>
            <Example
              title="Lange Beschriftungen"
              description="Aktionsgruppen dürfen umbrechen. Der Abstand bleibt auch dann mindestens 8 px."
            >
              <div className="guide-wrap-demo">
                <ActionGroup>
                  <Button
                    variant="primary"
                    onClick={() => announce('Alle ausgewählten Datensätze übernehmen')}
                  >
                    Alle ausgewählten Datensätze in eine neue Tabelle übernehmen
                  </Button>
                  <Button onClick={() => announce('Abbrechen')}>Abbrechen</Button>
                </ActionGroup>
              </div>
            </Example>
            <Example
              title="Menüs und Split-Buttons"
              description="Ein Menü-Button öffnet zunächst ein Menü. Bei einem Split-Button führt die linke Fläche die benannte Aktion sofort aus; der Pfeil öffnet die Varianten derselben Aktion."
            >
              <ActionGroup>
                <MenuButton
                  label="Exportieren"
                  actions={[
                    {
                      label: 'Als CSV exportieren',
                      onSelect: () => announce('Als CSV exportiert'),
                    },
                    {
                      label: 'Als Parquet exportieren',
                      onSelect: () => announce('Als Parquet exportiert'),
                    },
                    {
                      label: 'Exportoptionen bearbeiten',
                      separatorBefore: true,
                      onSelect: () => announce('Exportoptionen geöffnet'),
                    },
                  ]}
                />
                <SplitButton
                  label="CSV exportieren"
                  menuLabel="Weitere Exportformate"
                  onClick={() => announce('Als CSV exportiert')}
                  actions={[
                    {
                      label: 'Als Parquet exportieren',
                      onSelect: () => announce('Als Parquet exportiert'),
                    },
                    {
                      label: 'Als Excel-Datei exportieren',
                      onSelect: () => announce('Als Excel-Datei exportiert'),
                    },
                  ]}
                />
                <ActionMenu
                  actions={[
                    {
                      label: 'Beispielprojekt duplizieren',
                      onSelect: () => announce('Beispielprojekt dupliziert'),
                    },
                    {label: 'Nicht verfügbare Aktion', disabled: true, onSelect: () => {}},
                    {
                      label: 'Beispielprojekt löschen',
                      tone: 'danger',
                      separatorBefore: true,
                      onSelect: () => announce('Beispielprojekt löschen'),
                    },
                  ]}
                />
              </ActionGroup>
            </Example>
            <ActionStatus data-testid="action-status">{lastAction}</ActionStatus>
          </Section>

          <Section
            id="formulare"
            title="Formulare"
            intro="Labels stehen sichtbar oberhalb des Controls. Erforderliche Felder benötigen keinen Zusatz; optionale Felder zeigen «(optional)» direkt am Label. Die Felder speichern nichts."
          >
            <Example title="Felder und Zustände">
              <div className="guide-form">
                <FormField label="Projektname" hint="Ein eindeutiger Name für das Projekt.">
                  <Input required placeholder="z. B. Schulstandorte" />
                </FormField>
                <FormField label="Beschreibung" optional>
                  <Textarea placeholder="Wofür wird dieses Projekt verwendet?" />
                </FormField>
                <FormField
                  label="Projektkürzel"
                  error="Das Kürzel wird bereits verwendet. Bitte wählen Sie ein anderes."
                >
                  <Input defaultValue="elk" />
                </FormField>
                <FormField label="Schreibgeschützter Name">
                  <Input readOnly value="Datenwerkstatt: Beispielprojekt" />
                </FormField>
                <FormField label="Deaktivierte Eingabe">
                  <Input disabled value="Nicht verfügbar" />
                </FormField>
                <FormField label="Ablageort">
                  <Select defaultValue="browser">
                    <option value="browser">Nur in diesem Browser</option>
                    <option value="session">Nur für diese Sitzung</option>
                  </Select>
                </FormField>
                <FormField label="Ein langes Label, das auf schmalen Ansichten über mehrere Zeilen laufen darf">
                  <Input placeholder="Beispielwert" />
                </FormField>
              </div>
            </Example>
            <Example
              title="Auswahl"
              description="Checkboxen und Radiobuttons stehen links, die anklickbare Beschriftung folgt mit 8 px Abstand."
            >
              <div className="guide-form">
                <FormField label="Originaldatei behalten">
                  <Input type="checkbox" />
                </FormField>
                <fieldset className="guide-fieldset">
                  <legend>Darstellung</legend>
                  <FormField label="Übersicht">
                    <Input type="radio" name="guide-view" defaultChecked />
                  </FormField>
                  <FormField label="Tabelle">
                    <Input type="radio" name="guide-view" />
                  </FormField>
                </fieldset>
              </div>
            </Example>
          </Section>

          <Section
            id="status"
            title="Status und Hinweise"
            intro="Farbe und Icon ergänzen die Aussage, ersetzen sie aber nicht. Statusbadges sind nicht interaktiv; dauerhafte Hinweise und einfache Erfolge werden unterschieden."
          >
            <Example
              title="Statusbadges"
              description="Die Bezeichnung bleibt auch ohne Farbwahrnehmung verständlich."
            >
              <ul className="guide-badge-list">
                <li>
                  <StatusBadge tone="neutral">Entwurf</StatusBadge>
                </li>
                <li>
                  <StatusBadge tone="info">In Prüfung</StatusBadge>
                </li>
                <li>
                  <StatusBadge tone="success">Validiert</StatusBadge>
                </li>
                <li>
                  <StatusBadge tone="warning">Unvollständig</StatusBadge>
                </li>
                <li>
                  <StatusBadge tone="danger">Fehler</StatusBadge>
                </li>
              </ul>
            </Example>
            <Example
              title="Hinweise"
              description="Beispiele für die vier Statusrollen. Jede Meldung benennt ihre Bedeutung im Text."
            >
              <div className="guide-notice-list">
                <Notice tone="info">
                  <p>Hinweis: Die Vorschau zeigt die ersten 200 Zeilen.</p>
                </Notice>
                <Notice tone="success">
                  <p>Erfolgreich gespeichert.</p>
                </Notice>
                <Notice tone="warning">
                  <p>Warnung: Nur in dieser Sitzung verfügbar. Exportieren Sie benötigte Daten.</p>
                </Notice>
                <Notice tone="danger">
                  <p>Fehler: Die Datei konnte nicht gelesen werden.</p>
                </Notice>
              </div>
            </Example>
            <Example
              title="Schliessbarer Hinweis"
              description="Das Schliessen-Symbol bleibt über die ganze Höhe mittig. Nach dem Schliessen geht der Fokus zur auslösenden Aktion zurück."
            >
              {noticeVisible && (
                <Notice
                  tone="warning"
                  onDismiss={() => setNoticeVisible(false)}
                  dismissFocusRef={noticeTrigger}
                >
                  <p>
                    Warnung: Ein Teil der Datei konnte nicht gelesen werden. Die Vorschau enthält
                    nur die lesbaren Zeilen.
                  </p>
                </Notice>
              )}
              <ActionGroup className="guide-notice-reopen">
                <Button ref={noticeTrigger} onClick={() => setNoticeVisible(true)}>
                  Hinweis erneut anzeigen
                </Button>
              </ActionGroup>
            </Example>
            <Example
              title="Einfacher Erfolg"
              description="Ein einfacher Erfolg ist ungefärbt und keine dauerhafte Hinweisfläche."
            >
              <ActionStatus>Erfolgreich gespeichert.</ActionStatus>
            </Example>
            <Example title="Leerer Zustand">
              <EmptyState>
                <p>
                  Noch keine gespeicherten Analysen. Legen Sie eine erste Analyse an, um ihre
                  Ergebnisse hier zu sehen.
                </p>
              </EmptyState>
            </Example>
          </Section>

          <Section
            id="tabellen"
            title="Tabellen"
            intro="Kopf und Datenzellen einer Spalte verwenden dieselbe Ausrichtung. Zahlen stehen rechts, Text, Zeitangaben und Kennungen links. Vertikale Gitterlinien entfallen."
          >
            <Example
              title="Projektliste"
              description="Daten und Analysen sind Zahlenkolonnen. NULL bleibt als fehlender Wert sichtbar; Kennungen wie 00123 werden nicht als Zahlen behandelt."
            >
              <div
                className="guide-table-scroll"
                role="region"
                aria-label="Beispieltabelle mit Projekten"
                tabIndex={0}
              >
                <table className="dw-table guide-table">
                  <caption>Musterprojekte</caption>
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col" className="numeric">
                        Daten
                      </th>
                      <th scope="col" className="numeric">
                        Analysen
                      </th>
                      <th scope="col">Kennung</th>
                      <th scope="col">Zuletzt bearbeitet</th>
                      <th scope="col" className="actions">
                        Aktionen
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.name}>
                        <td>{project.name}</td>
                        <td className="numeric">{project.datasets}</td>
                        <td className="numeric">
                          {project.analyses === null ? (
                            <span className="guide-null">NULL</span>
                          ) : (
                            project.analyses
                          )}
                        </td>
                        <td>{project.identifier}</td>
                        <td>
                          <time dateTime={project.updatedAt}>{project.updatedLabel}</time>
                        </td>
                        <td className="actions">
                          <ActionMenu
                            iconOnly
                            size="compact"
                            label={`Aktionen für ${project.name}`}
                            actions={[
                              {
                                label: 'Projekt öffnen',
                                onSelect: () => announceTable(`${project.name} öffnen`),
                              },
                              {
                                label: 'Projekt duplizieren',
                                onSelect: () => announceTable(`${project.name} duplizieren`),
                              },
                            ]}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ActionStatus data-testid="table-action-status">{tableAction}</ActionStatus>
            </Example>
          </Section>

          <Section
            id="navigation-dialoge"
            title="Navigation und Dialoge"
            intro="Der Seitenkopf oben zeigt die neutrale Marke. Navigation verwendet lokale Icons und eine zusätzliche Kontur für das aktuelle Ziel. Dialoge und Tooltips nutzen die gemeinsamen Komponenten."
          >
            <Example
              title="Ausgeklappte Navigation"
              description="Das aktuelle Ziel trägt eine helle Auswahlfläche und eine 2 px innenliegende Kontur. Der Tastaturfokus kommt zusätzlich als äusserer Ring hinzu."
            >
              <div className="guide-nav-row">
                <div className="guide-nav-frame">
                  <nav className="sidebar expanded" aria-label="Beispielnavigation">
                    {navigationItems.map((item) => (
                      <NavigationItem
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        tooltip={
                          item.label === 'SQL'
                            ? 'SQL mit DuckDB'
                            : item.label === 'R'
                              ? 'R mit webR'
                              : item.label
                        }
                        expanded
                        current={item.current ?? false}
                      >
                        <a href={item.href} />
                      </NavigationItem>
                    ))}
                  </nav>
                </div>
                <p className="guide-nav-note">
                  Die ausgeklappte Navigation ist 212 px breit. Eingeklappt misst sie 52 px.
                </p>
              </div>
            </Example>
            <Example
              title="Eingeklappte Navigation mit Tooltip"
              description="Im eingeklappten Zustand bleibt das Icon sichtbar. Tooltip erscheint nach 250 ms Hover und sofort bei Tastaturfokus."
            >
              <div className="guide-nav-row">
                <div className="guide-nav-frame guide-nav-frame--compact">
                  <nav className="sidebar" aria-label="Eingeklappte Beispielnavigation">
                    <NavigationItem
                      icon="database"
                      label="SQL"
                      tooltip="SQL mit DuckDB"
                      expanded={false}
                    >
                      <a href="#typografie" />
                    </NavigationItem>
                    <NavigationItem
                      icon="bar-chart-line"
                      label="R"
                      tooltip="R mit webR"
                      expanded={false}
                    >
                      <a href="#tabellen" />
                    </NavigationItem>
                  </nav>
                </div>
                <p className="guide-nav-note">Das Bedienziel bleibt mindestens 40 × 40 px gross.</p>
              </div>
            </Example>
            <Example
              title="Dialog"
              description="Ein nativer Dialog übernimmt Fokusführung und Fokusrückgabe. Escape schliesst ihn; die Schaltflächen bleiben erreichbar, auch wenn der Inhalt scrollt."
            >
              <ActionGroup>
                <Button
                  onClick={() => {
                    setDialogStatus('Kein Dialog geöffnet.');
                    setDialogOpen(true);
                  }}
                >
                  Dialog öffnen
                </Button>
              </ActionGroup>
              <ActionStatus data-testid="dialog-status">{dialogStatus}</ActionStatus>
              {dialogOpen && (
                <Modal
                  title="Beispielprojekt duplizieren"
                  onClose={() => setDialogOpen(false)}
                  showClose={false}
                  footer={
                    <>
                      <Button onClick={() => setDialogOpen(false)}>Abbrechen</Button>
                      <Button
                        variant="primary"
                        onClick={() => {
                          setDialogOpen(false);
                          setDialogStatus(
                            'Beispielaktion «Duplizieren» bestätigt. Es wurde kein Projekt erstellt.',
                          );
                        }}
                      >
                        Duplizieren
                      </Button>
                    </>
                  }
                >
                  <p>
                    Das Beispiel zeigt einen Dialog mit Kopf, Inhalt und Fuss. Der Fokus bleibt
                    innerhalb des Dialogs und kehrt anschliessend zur auslösenden Schaltfläche
                    zurück.
                  </p>
                  <FormField
                    label="Name der Kopie"
                    hint="Dieser Name ist nur ein lokales Beispiel."
                  >
                    <Input defaultValue="Musterprojekt – Kopie" />
                  </FormField>
                </Modal>
              )}
            </Example>
          </Section>

          <footer className="guide-footer">
            <p>
              Grundlage ist das Designsystem (<code>docs/DESIGN_SYSTEM.md</code>), Version 1.4. Die
              Seite ist eine reine Entwicklungsansicht und nicht Teil des Produktbuilds.
            </p>
          </footer>
        </main>
      </div>
    </>
  );
}
