# Arbeitsregeln für SAX Power Home

Antworte dem Nutzer immer auf Deutsch. Die Integration verbindet einen
SAX-Power-Speicher lokal per Modbus TCP mit Home Assistant. Die Einrichtung
erfolgt über die Oberfläche. Das Vue-Dashboard gehört zur Integration.

## Orientierung

- [README](README.md) für Installation und Bedienung,
  [DEVELOPMENT](DEVELOPMENT.md#aufbau) für Architektur und Datenfluss.
- [anforderung.yaml](anforderung.yaml) beschreibt den aktuellen Stand je
  REQ-ID. Bei Verhaltensänderungen Anforderung, Regressionstest und
  betroffene Dokumentation zusammen anpassen. Historie gehört ins Git-Log.
- Bei Anleitungen und Screenshots den [Dashboard-Skill](.agents/skills/sax-dashboard-docs/SKILL.md)
  und die [Prüfübersicht](docs/vue-dashboard-parity.md) verwenden.
- Bei Änderungen an Ladefunktionen oder Schreibpfaden den
  [Prüfablauf für die Ladesteuerung](.agents/skills/sax-control-review/SKILL.md)
  mit den betroffenen Tests ausführen.

## Architektur und Sicherheit

- Python 3.14 mit vollständigen Typangaben. Kein blockierendes I/O im
  Event-Loop. Kommentare erklären Gründe und verweisen auf die passende REQ-ID.
- `domain/` bleibt unabhängig von Frameworks. Ladefreigaben gehören nach
  `application/charge_policy.py`. HA und pymodbus über Ports anbinden.
  Der `SaxPowerCoordinator` bündelt Modbus-Zugriffe. Entitäten lesen
  Coordinator-Daten und starten kein eigenes Polling.
- [Registerkarte](modbus_llm.yaml) und [Herstellerdokument](modbus.pdf)
  beachten. Basic (Standard-ID 64) verwendet Adresse minus 40001,
  SunSpec (100) Adresse minus 40000. Skalierung mit `Wert * 10**sunssf`.
  Werte vor jedem Schreiben prüfen und Prozentwerte begrenzen. Wiederholung
  und Rücknahme von Sollwerten gemäß REQ-TIMED-SOC-CHARGE und
  REQ-GRID-SERVING-CHARGE absichern. Modbus-Fehler und Timeouts an der
  HA-Grenze in UpdateFailed bzw. ConfigEntryNotReady übersetzen.
- Softwareeinstellungen einschließlich Tarif- und Quellenwechsel atomar
  validieren und ohne Warten auf Modbus oder Gerätesperre bestätigen.
  Der gemeinsame Worker gleicht den letzten Stand unter den Sperren ab.
  Physische Aktionen erst nach Gerätebestätigung als erfolgreich anzeigen.
  Laufende Aktionen sofort barrierefrei kennzeichnen, Doppelaufrufe verhindern
  und bei Fehlern bestätigte Werte sowie Entwürfe erhalten.
- Keine Zugangsdaten einchecken. Lokale Simulatoren für Gerätetests nutzen.
  `tests/real_device.yaml` mit `host` aktiviert echte Hardwaretests.

## Prüfungen nach Änderung

Im Devcontainer direkt arbeiten, sonst im Repository `source .venv/bin/activate`.
Für die beiden HA-Versionen getrennte Umgebungen mit
[requirements_test.txt](requirements_test.txt) und
[requirements_test_2026_11.txt](requirements_test_2026_11.txt) verwenden.

- Bei reiner Dokumentation Inhalt, Links und Bilder prüfen und
  `git diff --check` ausführen. Das gilt auch bei einem reinen Versionssprung.
  Python-Tests und Linter sind dafür lokal entbehrlich. CI bleibt verbindlich.
- Bei Code und Tests zunächst gezielt prüfen. Vor Freigabe müssen `pytest -v`,
  `ruff check custom_components scripts tests` und
  `black --check custom_components scripts tests` erfolgreich sein.
  Ohne Geräteadresse übersprungene Hardwaretests sind erwartbar.
- Bei Frontend-Code zusätzlich in `frontend/` die [Frontend-Prüfungen](DEVELOPMENT.md#dashboard-sax-power)
  ausführen und das neu gebaute Bundle einchecken. Für reine Screenshots
  das vorhandene Bundle verwenden.
- Bei Abhängigkeiten, Build, Konfiguration oder CI die betroffenen Werkzeuge
  prüfen. Bei Einfluss auf Laufzeit oder Tests auch die Python-Prüfungen ausführen.
  Durchgeführte Prüfungen und Einschränkungen berichten.

## Git und Veröffentlichung

1. Für Analysen und lokale Versuche sind Commit, PR und Release-Metadaten
   entbehrlich. Vor einem neuen Branch auf `main` mit `git fetch origin`
   und `git pull origin main --ff-only` aktualisieren. Änderungen auf einem
   Feature-Branch vornehmen. Nie direkt auf `main` committen.
2. Vor Veröffentlichung [Release](.github/workflows/release.yaml) und
   [Snapshot](.github/workflows/snapshot-release.yaml) lesen. Erneut prüfen,
   wenn sie sich ändern. Pro PR genau ein Label wählen. Stabile PRs verwenden
   `release:major`, `release:minor` oder `release:patch`.
   Manifestversion aus dem letzten stabilen SemVer-Tag ableiten. Vor dem
   Commit `python scripts/release_metadata.py --labels-json '["release:patch"]'`
   mit passendem Label ausführen.
3. `release:snapshot` dient isolierten Integrationstests. Das Manifest bleibt
   stabil, erfolgreiche CI veröffentlicht den getesteten Commit als Prerelease.
   Niemals mit Snapshot-Label mergen. Vor dem Merge stabiles Label setzen,
   Manifest anheben und CI erneut durchlaufen lassen.
4. Für Dokumentation und die in der Release-Prüfung freigegebenen Dateien
   nutze `release:none`, wenn kein Release gewünscht ist. Die Manifestversion
   bleibt stabil. Verwende einen Merge-Commit oder Squash-Merge, damit die
   Prüfung alle Änderungen des PR erfasst.
5. Veröffentlichbare Änderungen auf Deutsch im Imperativ mit Begründung
   committen und einen PR gegen `main` erstellen, sofern der Auftrag nicht
   lokal bleibt. Den gesamten Diff einschließlich Nachbesserungen auf
   Korrektheit, Regressionen, Gerätesicherheit und Testabdeckung prüfen.
   Befunde beheben, erneut prüfen und Commit-ID samt Ergebnis im PR festhalten.
6. Erst nach erfolgreichem Review und grünen Pflichtprüfungen für den aktuellen
   PR-Stand darf ohne weitere Rückfrage gemergt werden. Einschränkungen des
   Auftrags beachten. Nach Veröffentlichung auf `main` zurückkehren. Lokale
   Branches erst nach Commit und Push löschen, Remote-Branches offener PRs erhalten.
