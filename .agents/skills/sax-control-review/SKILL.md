---
name: sax-control-review
description: Prüfe Änderungen an SAX-Ladesteuerung, Tarifwechseln und schreibenden Dashboard-Aktionen auf Gerätesicherheit, Reaktionszeit und korrekte Bestätigungen.
---

# Schreibpfade prüfen

Ordne die Änderung dem passenden REQ-Block in [anforderung.yaml](../../../anforderung.yaml)
zu. Verfolge den Weg vom Bedienelement über HA-Service oder WebSocket bis zum
Coordinator und zur Gerätebestätigung. Verwende die Testzuordnung in
[DEVELOPMENT.md](../../../DEVELOPMENT.md#dashboard-sax-power).

- Halte die Gerätesperre im Test. Gültige Softwarewerte und HA-Ereignisse
  müssen vorher ankommen. Nach Freigabe muss der gemeinsame Worker den
  letzten bestätigten Stand anwenden. Prüfe Ablehnung und Shutdown ohne
  Teiländerung sowie Persistenz nach Neustart.
- Wechsle Tarif und Quelle tatsächlich während beider Bestätigungsphasen
  und periodischer Schreibvorgänge. Prüfe atomare Validierung und dass alte
  Aufträge unter den Gerätesperren auslaufen. Kontrolliere den letzten
  Sollwert auch nach Timeout, Abbruch, Fensterende und Deaktivierung.
- Verzögere die Antwort und simuliere Fehler. Prüfe sofort sichtbaren,
  zugänglichen Fortschritt, Schutz vor Doppelklicks, bestätigten Zustand
  und erhaltene Entwürfe. Physische Befehle brauchen eine Gerätebestätigung.
- Nutze `tests/test_control_response.py`, `tests/test_month_switch_response.py`
  und `tests/test_vue_dashboard_e2e.py` für die relevanten Grenzen.
  Ergänze die betroffenen Komponenten- und Browserfälle in `frontend/`.
  Teste Tarifeditor und Ladepause in Chromium und WebKit mit Tastatureingabe,
  Fokuswechsel und change-Ereignis, unvollständigen Stunden, Mitternacht
  und mehreren Fenstern. Prüfe beim Speichern den sichtbaren Wert und
  die genaue Fehlerposition. Führe die Safari-Regression auf macOS aus,
  da Linux-WebKit andere Eingabeelemente verwendet.
- Berichte Befunde mit Datei, Auslöser, beobachteter Wirkung und fehlendem
  Test. Unterscheide simulierte Geräteantworten und echte Hardware.
