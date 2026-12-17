# Datenwerkstatt V1 — technisch geprüftes Testprofil

Dieses Repository enthält die verbindliche V1-Spezifikation und die eigenständige Anwendung. **P0–P8 sind für die dokumentierte Testkonfiguration technisch abgenommen; die produktive Veröffentlichung ist nicht freigegeben.** Implementiert sind lokale Projekte, bestätigte CSV-/Parquet- und Portalimporte, echte SQL-/R-Läufe, vollständiger SQL→R→SQL-Transfer, stabile Resultate/Paging, Aufbewahren, Daten-/Grafikexport und Projektarchive. Archivimport, Duplizieren, Recovery und Mehrtab-Schreibschutz erhalten Code und historische Herkunft. SQL und Dateiimport teilen einen sessioneigenen DuckDB-Connector; R startet lazy pro Workspace. P0–P8 sind geprüft. Statisches Deployment, gemessene Arbeitsflächen und Betriebsfunktionen sind geliefert; P8 weist 198 funktionale Browserfälle und 45 Deploymentfälle nach. Der echte Safari-Pilot einschliesslich vollständigem Prozessneustart ist bestanden. Vor produktiver Veröffentlichung bleiben bestätigte Portal-/Ingresskonfiguration und Distributionspflichten zu erfüllen.

Der genaue Stand, tatsächliche Befehle/Fehlläufe und offene Abnahmen stehen in [docs/IMPLEMENTATION_STATUS.md](docs/IMPLEMENTATION_STATUS.md) und [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md).

## Projekte und Daten

Der Einstieg liegt unter `/projects`. Ein Projekt enthält Datensätze mit unveränderlichen Datenständen und gespeicherte SQL-/R-Analysen. Die Übersicht zeigt Projektangaben, Analysen und eine kompakte Datenliste; die Datenseite bietet Import und Verwaltung sowie eingeklappte Datenstände und Herkunft. SQL/R zeigen lesbare eingefrorene Läufe mit ihren Eingaben und konkreten Ergebnissen. Alte `/workspaces`-URLs entfallen ohne Weiterleitung. Bestehende IDs, Browserdaten und Projektdateien bleiben erhalten.

Die historischen Prüfbelege stehen im [Bericht zu Projekten und Beziehungen](https://github.com/sogis/dateninfrastruktur-datenwerkstatt/blob/87b25af0f05171166483da2b44e11b88e3b3301d/docs/verification/projects/README.md).

## Designsystem

[Das Designsystem](docs/DESIGN_SYSTEM.md) legt Farben und Hintergründe, Typografie, Formularlabels, Abstände, SVG-Icons und Komponenten verbindlich fest. Die Umsetzung steht im [Implementierungsstatus](docs/IMPLEMENTATION_STATUS.md), die damaligen Screenshots und Prüfungen im [UI-Abnahmebericht](https://github.com/sogis/dateninfrastruktur-datenwerkstatt/blob/87b25af0f05171166483da2b44e11b88e3b3301d/docs/verification/design-system/README.md).

Die [visuelle Designsystem-Referenz](design-system.html) liegt als einzelne, eigenständige HTML-Datei im Repository und kann direkt im Browser geöffnet werden. Sie benötigt weder Entwicklungsserver noch Netzwerk. Eine zweite Fassung mit der UI-Schrift Atkinson Hyperlegible Next liegt unter [design-system-atkinson.html](design-system-atkinson.html); die Standardfassung bleibt unverändert. Die Quellen stehen unter `design-system/`; nach Änderungen werden die Dateien mit `npm run designsystem:build` beziehungsweise `npm run designsystem:build:atkinson` neu erzeugt. Die Referenzen sind nicht Teil des Produktbuilds.

## Lokaler Entwicklungsstart

Node 22.23.1 und npm 11.18.0 verwenden (`.node-version`, `engines`).

```sh
npm ci
npm run assets:prepare
npm run dev
```

Die App läuft auf `http://127.0.0.1:4173`. `public/runtime-config.json` ist ausdrücklich ein lokales Entwicklungsprofil ohne produktive Portalendpunkte. Der erste Assetabruf benötigt Netzwerkzugriff für die DuckDB-Extensions und den kuratierten R-Paketspiegel; danach werden die gepinnten, hashgeprüften lokalen Assets genutzt. Ohne erfolgreichen echten Speichertest bietet die App einen ausdrücklich zu bestätigenden Sitzungsmodus an. Browserdaten sind kein Backup.

```sh
npx playwright install chromium firefox webkit
npm run verify
npm run test:browser-matrix
npx playwright test
```

`verify` prüft TypeScript, Modulgrenzen/Lint, Unit-/übernommene Regressionstests, Build sowie reale Chromium-Integrations- und E2E-Fälle. `test:browser-matrix` führt die Integrationsfälle in allen drei Browsern aus; `npx playwright test` zusätzlich die E2E-Fälle und Ressourcenmessung. Die vollständige Zuordnung steht in [docs/ACCEPTANCE_STATUS.md](docs/ACCEPTANCE_STATUS.md). Der tatsächliche Safari-Pilot einschliesslich Prozessneustart und der fachliche Golden Path mit echtem Archiv-Rundlauf sind im dokumentierten Testprofil bestanden. Produktive Releasevoraussetzungen und der offene Safari-/Monaco-Clipboard-Diagnosebefund stehen in [docs/RELEASE_CHECKLIST.md](docs/RELEASE_CHECKLIST.md).

Quellbaseline und Entscheidungen: [docs/BASELINE.md](docs/BASELINE.md), [docs/MIGRATION_MATRIX.md](docs/MIGRATION_MATRIX.md), [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md). Das Quellportal wird nicht geändert.

## Einstieg

Paket in das autorisierte neue Zielrepository übernehmen. Vorhandene Dateien/Anweisungen nicht überschreiben, sondern zusammenführen. Den Text aus [PROMPT.md](PROMPT.md) an den Coding-Agenten geben.

| Datei                                                      | Zweck                                                                 |
| ---------------------------------------------------------- | --------------------------------------------------------------------- |
| [AGENTS.md](AGENTS.md)                                     | Arbeitsregeln und Qualitätsgrenzen für den Agenten                    |
| [SPEC.md](SPEC.md)                                         | Verbindlicher Produkt-, Architektur-, Daten-, UI- und Betriebsvertrag |
| [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)           | Reihenfolge P0–P8, konkrete Lieferobjekte und Phasengates             |
| [ACCEPTANCE_TESTS.md](ACCEPTANCE_TESTS.md)                 | Nachprüfbare Szenarien und Requirement-Zuordnung                      |
| [contracts/domain.ts](contracts/domain.ts)                 | Serialisierbares Fachmodell                                           |
| [contracts/ports.ts](contracts/ports.ts)                   | Eigene Infrastruktur-/Runtime-Schnittstellen                          |
| [contracts/catalog.ts](contracts/catalog.ts)               | Katalogindex und aufgelöste Quellen                                   |
| [contracts/archive.ts](contracts/archive.ts)               | .dwproj-Projektarchiv                                                 |
| [contracts/runtime-config.ts](contracts/runtime-config.ts) | Betreiberkonfiguration und Pilotlimits                                |
| [fixtures/README.md](fixtures/README.md)                   | Testdaten, genaue Schemata und erwarteter SQL–R–SQL-Ablauf            |
| [docs/SOURCES.md](docs/SOURCES.md)                         | Quellcodebaseline und offizielle technische Referenzen                |
| [docs/VERIFICATION.md](docs/VERIFICATION.md)               | Was am Spezifikationspaket tatsächlich geprüft wurde                  |

## Abgrenzung

V1: lokale Projekte, mehrere Datenquellen, SQL, R, Austausch, Speicherung und Projektarchive. Keine KI, Anmeldung, Freigaben, ClickHouse-Ausführung, Notebook-/Canvas-Plattform oder allgemeine Pluginarchitektur.

Der Portaladapter nutzt die bereits vorhandenen `explore/context.json`-Endpunkte. Ein optionaler kleiner Suchindex ist ausdrücklich ein neuer Vertrag. Das Portal muss für den ersten funktionierenden URL-/Deep-Link-Einstieg nicht als Anwendung umgebaut werden.

## Paketprüfung

`python tools/verify-package.py` prüft Dokumentlinks, Requirement-/Test-Zuordnung, Fixture-Sollwerte und Manifestreferenzen des Pakets. `tsc -p contracts/tsconfig.json` prüft die eigenen TypeScript-Verträge. Diese Prüfungen ersetzen nicht die Browser-, Engine- und E2E-Tests.

Die Oberfläche verwendet das organisationsunabhängige helle Theme `neutral-blue`, lokale variable Source Sans 3 (3.052R) mit Systemfont-Fallback, JetBrains Mono 2.304 für Code und Konsole sowie lokale Bootstrap-SVGs 1.13.1. Die zentrale Markenkonfiguration in `src/app/brand.ts` zeigt standardmässig den neutralen DW-Platzhalter und „Datenwerkstatt“; ein eigenes lokales Logo und ein Organisationsname können dort ergänzt werden. [Schriftherkunft und Lizenzen](docs/FONT_PROVENANCE.md) sowie das [Designsystem](docs/DESIGN_SYSTEM.md) dokumentieren die aktive Variante. Frühere Kantonsassets bleiben als historischer Bestand erhalten. Monacos interner lizenzierter Iconfont bleibt unverändert.

## Statischer Betrieb

Container, Unterpfad `/lab/`, Betreiberkonfiguration, CSP-/Kommunikationsprofile, Diagnose und Backup sind in [docs/OPERATIONS.md](docs/OPERATIONS.md) beschrieben. `npm run test:deployment` prüft drei echte Containerprofile mit beliebiger UID. Das Produktionsimage startet ausschliesslich Caddy auf Port 8080.
