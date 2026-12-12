---
name: sax-dashboard-docs
description: Aktualisiere die SAX-Power-Bedienungsanleitung, die Dashboard-Prüfübersicht und echte Screenshots des ausgelieferten Vue-Panels mit simulierten Home-Assistant-Daten.
---

# Dashboard dokumentieren

Arbeite vom Repository aus. Gleiche Tabnamen und Pfade mit `frontend/src/tabs.ts`,
Beschriftungen mit den Views, Komponenten und HA-Übersetzungen ab. Prüfe bei
Widersprüchen das aktuelle Bundle und die zugehörigen REQ-VUE-Blöcke.
Die README führt durch Aufgaben. Die Zuordnung zu Entitäten und Tests gehört
in [die Prüfübersicht](../../../docs/vue-dashboard-parity.md).

## Aufnahmen ohne Speicher

- Starte in `frontend/` mit `npm run preview:browser` den lokalen Server.
  Er liefert das eingecheckte Bundle samt simulierter HA-Schnittstelle aus.
  Für reine Dokumentation entfällt der Build. Bleibe auf der Testseite.
- Öffne in Playwright Chromium `http://127.0.0.1:5190/sax-power-vue/<Pfad>`.
  Nutze 1440 × 1000 für Deutsch/hell und 390 × 844 für Englisch/dunkel.
  Klicke für die zweite Variante in der Fixture auf `#language` und `#theme`.
  Beginne mit einem frischen Kontext, wenn gespeicherte Tarifdaten stören.
- Wähle die Beispieldaten passend zur Ansicht. `stromtarif?bridge-plan`
  liefert die Bedarfsplanung, `stromtarif?dynamic-plan` den dynamischen Tarif.
  Richte für die Bedarfsplanung auch die PV-Quelle im simulierten Tarifprofil
  ein wie in `frontend/browser/bridge-charge.spec.ts`. Orientiere die Browserzeit
  an den Preisserien in `fixture.js` und verwende Europe/Berlin.
  Für den Vergleich mit 3.600 kWh nutze die Angebote aus `fillExampleTariffs`
  in `frontend/browser/tariff-comparison.spec.ts` und öffne den Kostenverlauf.
- Warte auf die bestätigte Anzeige und geladene Diagramme. Fotografiere
  `sax-power-vue-panel` oder den offenen Bestätigungsdialog mit
  `locator.screenshot()`. Prüfe Lesbarkeit, Zeitbezug, Beispielrechnung und
  fehlende Daten. Halte Hilfsleiste und echte Gerätedaten aus dem Bild.
- Verwende `docs/images/vue-<ansicht>-desktop-light-de.png` und
  `docs/images/vue-<ansicht>-mobile-dark-en.png`. Aktualisiere Bildtabelle,
  Alttexte und Links. Suche vor dem Entfernen nach weiteren Verwendungen.
  Beende den eigenen Server und prüfe Diff, Dateipfade und Sprungmarken.
