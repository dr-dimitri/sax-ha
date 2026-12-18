# Dashboard SAX Power: Funktionen und Prüfnachweise

Die Integration richtet **SAX Power** unter `/sax-power-vue` automatisch ein.
Die Matrix verknüpft [Anforderungen](../anforderung.yaml),
[Views](../frontend/src/views) und Tests.
Die [Screenshots](#dashboard-screenshots) zeigen fünf Hauptbereiche und drei Unterseiten.

| Deutsch | Englisch | Pfad unter `/sax-power-vue` |
| --- | --- | --- |
| Übersicht | Overview | `allgemein` |
| Laden | Charging | `laden` |
| Laden → Verbrauchsprognose | Charging → Consumption forecast | `verbrauchsprognose` |
| Laden → Ladepause | Charging → Charging pause | `netzdienliches-laden` |
| PV-Prognose | PV forecast | `pv-prognose` |
| Tarif → Stromtarif | Tariff → Electricity tariff | `stromtarif` |
| Tarif → Tarifvergleich | Tariff → Tariff comparison | `tarifvergleich` |
| Bilanz | Savings | `ersparnis` |

Die folgenden Schlüssel sind **Entity-Domain und Registry-Suffix**, keine
fest programmierten Entity-IDs. Die tatsächliche ID wird aus dem SAX-Config-Entry
und der Entity Registry aufgelöst. Umbenennungen, deaktivierte optionale
Entitäten und Lese-/Bedienberechtigungen werden dadurch berücksichtigt.

## Gemeinsame Daten- und Bedienregeln

Breite Ansichten verwenden ein kompaktes Layout anhand der tatsächlich
verfügbaren Panelbreite: zwei Kartenspalten ab 860 px Inhaltsbreite.
Die Monatsauswahl der Ladepause startet als kompakte Zusammenfassung. Aufgeklappt stehen
vier Quartalsgruppen auf dem Smartphone in einer Spalte und bei ausreichendem
Platz in zwei Spalten, mit mindestens 14 px großen Namen und 44 × 44 px großen
Bedienflächen. Die sichtbare native Checkbox misst nur 22 × 22 px; ihr
zugeordnetes Label macht auch den umgebenden Bereich anklickbar. Die Reihenfolge
Januar bis Dezember bleibt im DOM und bei Tastaturbedienung unverändert. Die Gerätedetails nutzen ab
680 px zwei Spalten, darunter stehen die Gruppen untereinander. Ab 860 px stehen Statuskarte und Einstellungen bzw. Amortisation nebeneinander.
Auf schmalen Bildschirmen kommt der Status zuerst. Preisverlauf und
freie Auswertung nutzen die volle Breite.
Die Darstellung passt sich der verfügbaren Breite an. Beschriftungen und Werte
werden nicht abgeschnitten, die Bedienflächen von Eingaben und Schaltflächen
bleiben mindestens 44 px hoch.

Native Entity-Services bestätigen gültige Softwarekonfiguration und HA-Zustand ohne
Warten auf die Geräteauswertung. Das gilt für die drei Ladehauptschalter,
Monate, Max-SOC, Netzladeziel/Min-SOC, Preisgrenzen, Anzahl Stunden, Strategie,
Prognoseschwelle sowie einzelne und atomare Zeitfenster. Der Coordinator
merkt die Konfiguration sofort zum Speichern vor und wertet den neuesten
Stand im gemeinsamen Worker unter dem Control-Lock aus. Eine bestätigte
Konfiguration beschreibt den angenommenen Anwenderwert; Aktivitäts- und
Gerätezustände folgen weiterhin der quittierten Steuersequenz.
Implementierungsgrenzen und Ablauf stehen in `REQ-VUE-ENTITY-BINDING` und
[DEVELOPMENT.md](../DEVELOPMENT.md).

Unveränderte Zahlen und Zeiten erscheinen im Editor einmal. Weicht ein
Entwurf ab, bleibt der bestätigte Wert erkennbar. Die Automatikschalter
stehen in der jeweiligen Statuskarte. Beim Bearbeiten einer Laderegel wechselt
der Schalter in den Entwurf. Monatsauswahl der Ladepause und Speicherschalter
behalten die 22 × 22 px großen Kästchen und mindestens 44 × 44 px Klickfläche.
Status und Fehler bleiben sichtbar und zugänglich.

| Funktion | Verhalten | Automatisierte Prüfung |
| --- | --- | --- |
| Gestaltung der Karten | Die Folgeseiten übernehmen Kartenrand, Rundung, Hintergrund und Schatten der Übersicht. Symbole für Tarif, Ladepause und Bilanz behalten Form und Farbe. Die lokalen Symbole in den Statuskarten und am Titel des Tarifvergleichs sind dekorativ. | [Browser][browser-tests] vergleicht die berechneten Stile bei unterschiedlichen Theme-Farben für Karten und Trennlinien. |
| Zugehörigkeit und Berechtigung | `sax_power/dashboard/subscribe` liefert nur aktive, lesbare SAX-Entitäten des angeforderten Eintrags mit `entity_id`, `device_id`, `domain`, `key`, `name`, `states` und `can_control`. | [Metadaten-API][metadata-tests] |
| Live-Zustände | `hass.states` ist die gemeinsame Datenquelle. HA formatiert Werte; Sprach-/Zeitzoneneinstellungen werden beim Fallback beachtet. | [HA-Kontext][ha-tests], [Allgemein][general-tests] |
| Fehlende Werte | Fehlende Metadaten lassen normale Entity-Zeilen und leere Karten entfallen. In der Monatsauswahl bleiben fehlende Monate ausdrücklich erkennbar. Registrierte `unknown`-/`unavailable`-Zustände bleiben erkennbar; es entsteht keine Ersatz-Null. | [Controls][control-tests], alle View-Tests |
| Native Entity-Schalter | `switch.turn_on`/`turn_off` senden den ausdrücklich gewählten Zustand an die aufgelöste ID. | [HA-Kontext][ha-tests], [Controls][control-tests], [Ladeansichten][charging-tests] |
| Zahlen | `number.set_value`; endlicher Wert innerhalb der aktuellen Attribute `min`, `max`, `step`. Eingabe bleibt bis zur Übernahme lokal. | [Controls][control-tests], [Ladeansichten][charging-tests] |
| Uhrzeiten | Eingabe `HH:MM` mit `step=60`, explizite Übernahme als `HH:MM:00`, ohne eigene Zeitplanberechnung. Die produktive Ladepause übernimmt ihr vollständiges Paar über `sax_power.set_grid_serving_window`; die allgemeine Einzelzeit-Komponente verwendet weiterhin `time.set_value`. | [HA-Kontext][ha-tests], [Ladeansichten][charging-tests] |
| Auswahlfelder | `select.select_option`; erlaubte Werte aus `options`, Beschriftung aus den übersetzten Enum-Metadaten. | [Controls][control-tests], [Ladeansichten][charging-tests] |
| Eingabefehler | Ungültige Eingabe- und Auswahlfelder erhalten im gesamten Dashboard denselben roten Rahmen. Der Tastaturfokus bleibt erkennbar. | [Zahlen](../frontend/browser/number-input.spec.ts), [Zeiten](../frontend/browser/time-window.spec.ts), [Tarif und Sensorwahl](../frontend/browser/tariff-editor.spec.ts), [Datumswahl][browser-tests] |
| Bestätigung und Fehler | Ein laufender Aufruf sperrt alle Bedienelemente derselben Entität; eine gemeinsame Zeitfensteraktion sperrt beide Grenzen. Serviceantworten ersetzen keinen HA-Zustand. Fehler werden angezeigt; es gibt keinen automatischen erneuten Schreibversuch. | [Controls][control-tests], [HA-Kontext][ha-tests], [Ladeansichten][charging-tests] |
| Native Entity-Konfiguration | HA bestätigt angenommene Einstellungen unabhängig von Control-Lock und Modbus; Geräteaktivität erfordert weiterhin die quittierte Steuersequenz. | [Konfigurationsantworten][control-response-tests], [HA-E2E][ha-e2e-tests] |
| Beschriftung der Tarifwerte | Stromtarif zeigt bestätigte Zahlen- und Auswahlwerte ohne „Bestätigter Wert:“/„Confirmed value:“; lokale Entwürfe ersetzen diese nicht. Gemeinsame Zeitfenster-Bestätigung und Zahlen-/Auswahlbeschriftungen anderer Ansichten bleiben erhalten. Schalter kommen ohne zusätzliche Wertzeile aus. | [Controls][control-tests], [Ladeansichten][charging-tests] |
| Verbindung und Navigation | Ein gemeinsames Metadatenabo, Aufräumen bei Unmount, erneutes Abonnieren nach Reconnect, kein Schreiben bei Mount, Tabwechsel oder Reconnect. | [Panel][panel-tests], [HA-Kontext][ha-tests], [Browser][browser-tests] |

Der aktive Tarif folgt `economics_tariff_type`; die Hauptschalter steuern
keine Tab-Sichtbarkeit mehr. Stromtarif bleibt immer erreichbar. Die alten Routen
`dynamisches-laden` und `ladeautomatik` werden ohne Schreibaufruf oder zusätzlichen
History-Eintrag nach `stromtarif` umgeleitet. Ein ausgeschalteter Hauptschalter
ändert weder den ausgewählten Tarif noch dessen Preis-/Bilanzgrundlage.
[Paneltests][panel-tests] prüfen Navigation und Redirect.

## Übersicht

`GeneralView.vue`, Pfad `allgemein`, Anforderung `REQ-VUE-GENERAL`.
Die Speicherkarte und die Direktlinks stehen vor den Gerätedetails.
Die Gerätedetails gruppieren Speicher und Energie sowie System und Betrieb.
Administratoren bearbeiten die Messquellen in der eigenen Karte **Energieflüsse**
direkt über den Gerätedetails. Der **Einrichtungsassistent** ist am Ende der
Übersicht erreichbar, solange die Messquellen nicht bearbeitet werden
(`REQ-VUE-ENERGY-FLOW`).
Der Kreispfeil rechts oben wechselt Leuchtring, Glasgehäuse und Lichtsegmente.
Ein Browsertest lädt das Bundle mit geändertem Versionsparameter und prüft
die Bildauswahl ohne Geräteaktion. Die Komponententests prüfen die Farbgrenzen
für alle drei Bilder und das Verhalten bei gesperrtem Browserspeicher.

| Bereich | Domain und Schlüssel | Attribute, Grenzen und Sichtbarkeit | Prüfung |
| --- | --- | --- | --- |
| Einrichtung | `config_flow.py`, `dashboard_setup_pending` | Im HA-Dialog genügen Host und Bestätigung. Neue Einträge öffnen für Administratoren den Assistenten mit Energieflüssen, Stromtarif, Netzladung und PV-Prognose. Schließen und Fertig verändern keine Ladewerte. | [Config Flow](../tests/test_config_flow.py), [Browser](../frontend/browser/energy-flow.spec.ts) |
| Messquellen | `sax_power/dashboard/energy_flow/save`, `energy_flow` im Metadatenabo | Je Eintrag eine atomare Auswahl mit Revision. Nur externe Leistungssensoren in W, kW oder MW. Bei fehlenden Leserechten wird die Auswahl vollständig ausgeblendet. | [WebSocket](../tests/test_dashboard_energy_flow.py) |
| Energieflüsse | `sensor.smartmeter_power`, `sensor.charge_power`, `sensor.discharge_power`, externe PV- und Wallboxsensoren | PV-Smartmeter oder Summe der Wechselrichter. Die Wallboxsumme verrechnet Ladung und Rückspeisung. Hausverbrauch als Restleistung. Fehlende Messungen unterdrücken berechnete Wege, mehrere mögliche Zuordnungen erhalten einen Hinweis. | [Bilanz](../frontend/tests/energy-flow.test.ts), [Browser](../frontend/browser/energy-flow.spec.ts) |
| Abweichende Leistungen | SAX-Netz- und Speicherleistung als Referenz | Bis 100 W Fehlbetrag bleiben alle Messwerte sichtbar. Darüber erklärt ein Statushinweis den einzelnen ausgeblendeten Wert oder die unklare Ursache bei unveränderten Messwerten. **Haus + Auto** umfasst die ausgeblendete Wallbox. Graue Pfeile mit **?** zeigen die SAX-Leistung ohne zuordenbare Quelle. | [Grenzwerte und Zuordnung](../frontend/tests/energy-flow.test.ts), [Browser](../frontend/browser/energy-flow.spec.ts) mit DE/EN, Richtungen, stabiler Kartengröße und Rückkehr zur normalen Anzeige |
| Größe der Energieflussgrafik | Bestätigte PV- und Wallboxquellen | Die erste Messquelle für PV oder Wallbox erweitert die Grafik. Bei gleicher Panelbreite behalten Speicherkarte, Grafik und Speicherbild ihre Maße und Position bei Ladung, Stillstand, Entladung, Schätzhinweisen und fehlenden Leistungswerten. | [Browser](../frontend/browser/energy-flow.spec.ts) mit und ohne Zusatzgeräte auf Smartphone und Desktop |
| Speicherkarte | `sensor.soc`, `sensor.charge_power`, `sensor.discharge_power`, `sensor.smartmeter_power`, `sensor.storage_max_cell_temp`, `number.max_soc` | Richtung und große Leistungsanzeige links unter dem Ladezustand, Zelltemperatur und bestätigte Ladegrenze. Die Eingabe klappt nach erfolgreicher Übernahme ein. Bei Fehlern bleibt der Entwurf sichtbar. | [Allgemein][general-tests], [Browser][browser-tests], [Zahleneingabe](../frontend/browser/number-input.spec.ts) |
| Strompreis | `sensor.economics_current_import_price` | Aktueller Bezugspreis in ct/kWh, Link zum Tarif. | [Browser][browser-tests] |
| Verbrauchsprognose | `sax_power/dashboard/consumption/get` mit `preview_only: true` | Direktlink zu `verbrauchsprognose` mit Bedarf in kWh und Solarstart in HA-Ortszeit. Ohne Schätzung erscheint ein Strich. Fehlen die Quellenrechte, entfällt die Kachel. | [WebSocket](../tests/test_dashboard_consumption.py), [Allgemein][general-tests], [Browser](../frontend/browser/energy-flow.spec.ts) |
| Bilanz heute | `sensor.economics_net_savings`, `sensor.economics_status` | Tagesänderung aus der Recorder-Statistik wie in der Bilanz, keine Hochrechnung. | [Browser][browser-tests], [Ersparnis][savings-tests] |
| Ladezustand | `sensor.soc` | Prozentwert ohne aufklappbare Skala. Das Speicherbild ist unter 20 % rot, ab 20 % gelb und ab 50 % grün. | [Allgemein][general-tests] prüft Grenzwerte und ungültige Zustände. |
| Zelltemperatur | `sensor.storage_max_cell_temp` | Einmal als Messwert in der Speicherkarte. | [Allgemein][general-tests] prüft auch Werte außerhalb von 0 bis 40 °C sowie fehlende Daten. |
| Leistung | `sensor.charge_power`, `sensor.discharge_power`, `sensor.smartmeter_power` | Richtung und Betrag auf der Speicherkarte. Bei uneindeutiger Richtung bleiben die Einzelwerte sichtbar. | [Allgemein][general-tests], [Ladeansichten][charging-tests]: gemeinsamer Max-SOC |
| Speicher und Energie | `sensor.battery_capacity`, `sensor.energy_charged`, `sensor.energy_discharged` | Speicherkapazität und Energiezähler mit ihren Einheiten; keine Frontend-Akkumulation und keine eigene Energie-Karte. | [Allgemein][general-tests]: Anordnung und fehlende optionale Zeilen |
| Zellkalibrierung | `binary_sensor.cell_calibration_active`, `sensor.next_cell_calibration` | Status und lokalisiertes Datum ohne Uhrzeit folgen auf die entladene Energie. | [Allgemein][general-tests] |
| System und Betrieb | `sensor.sun_serial_number`, `sensor.sun_version_master`, `sensor.sun_version_gateway` | Optionale SunSpec-Daten; fehlende Zeilen und leere Karte werden ausgelassen. | [Allgemein][general-tests]: optionale Geräteinformationen |
| Betriebszustand | `sensor.storage_event_text`, `sensor.ic_control_mode_text` | Ereignis und Steuermodus als HA-Text. Hersteller, Modell und entfernte Statuskarten werden nicht wieder eingeführt. | [Allgemein][general-tests]: vollständige Reihenfolge, Live-Werte und Zeitformat |
| Gerät, letzte Zeile | `switch.storage_switch` | Übersetzungsschlüssel `storage`; Bestätigungsdialog vor EIN und AUS. Abbrechen/Escape sowie Änderungen von Zustand, ID, Bedienrecht oder Verbindung verwerfen die Auswahl ohne Schreiben; Bestätigung sendet genau einen vorhandenen HA-Service. | [Allgemein][general-tests], [Controls][control-tests], [Browser][browser-tests] |

## Laden

`ElectricityTariffView.vue`, Pfad `laden`, Anforderung
`REQ-VUE-ELECTRICITY-TARIFF`. Die Statuskarte zeigt Automatik und Ladeplan.
Bei einer eindeutigen Planung stehen Zeitspanne und Ziel über der aktuellen
Reichweite und dem erwarteten PV-Start. **Laderegeln** zeigt bestätigte Werte
oder die Bearbeitung. Darunter führen **Verbrauchsprognose** zur Auswertung
und **Ladepause** zur Pausenregel.
Das Öffnen von **Laden** fordert keine Tagespreiskurve an. Die [Browserprüfung][browser-tests] wechselt während einer
laufenden Aktion zum Tarif und prüft, dass nur ein Auftrag gesendet wird.

| Bereich | Datenquelle und Bedienung | Prüfung |
| --- | --- | --- |
| Automatische Netzladung | Ein gemeinsamer Hauptschalter sendet `tariff/configure` mit `automation_enabled`. Die Bestätigung wartet auch bei Tarif- oder Quellenwechseln weder auf die Gerätesperre noch auf Modbus. Reines Umschalten der Automatik lässt Tarifoptionen und Revision unverändert. Sofortige Fortschrittsanzeige, gesperrte Doppelklicks und Bestätigung durch den Server; unbekannte Zustände sperren den Schalter. Abschalten erhält Preise und Auswertung. | [Stromtarif][electricity-tests], [Ladesteuerung][tariff-control-tests] |
| PV-Prognose Netzladung | Unter Laderegeln sichtbare PV-Ertragsprognose über `sensor.charging_pv_forecast` als Zahlenwert mit kWh statt Name der gewählten Quelle, auch während der Netzladebearbeitung. Intern gilt der morgige Ertrag. Extern erfolgt die Aktualisierung beim Einrichten, beim Quellenwechsel und danach alle zehn Minuten, auch ohne geöffnetes Dashboard. Bei externen Lesefehlern bleibt der letzte gültige Wert einschließlich 0 kWh erhalten. Eine andere Quelle erhält keinen alten Wert. | [Stromtarif][electricity-tests], `tests/test_pv_forecast_reading.py`, [Browser][browser-tests] |
| Regeleditor | [ChargingRuleEditor.vue](../frontend/src/components/ChargingRuleEditor.vue) zeigt „Entwurf“ und trennt ihn von der gespeicherten Netzladung. Karten, Zeiten, Zahlen, Quellen, Monate, Wirkungsgrad und Netzautomatik bleiben lokal bis „Regel übernehmen“. „Abbrechen“ verwirft auch ausgeblendete Eingaben. Beide Buttonpaare sperren Doppeleingaben und erhalten Fehler samt Entwurf. | [Browser](../frontend/browser/charging-rule.spec.ts), [Backend](../tests/test_charging_rule.py), [Stromtarif][electricity-tests] |
| Vorschau | [ChargingRulePreview.vue](../frontend/src/components/ChargingRulePreview.vue) verwendet den aktuellen SOC, den Entwurf und passende bestätigte Tarifzeiten. Unbekannte Werte werden gekennzeichnet. Die Vorschau erzeugt keinen Ladeauftrag. | [Zeitvariabel](../frontend/browser/time-of-use-usability.spec.ts), [Dynamisch](../frontend/browser/dynamic-tariff.spec.ts) |
| Feste Startzeit | Beide Tarife nutzen `fixed_time_charging`, örtliche Startzeit und `number.timed_charge_max_soc` ohne Min.-SOC oder Preisplan als Startbedingung. `charging_method` beendet die feste Startzeit. Der Status stammt aus `timed_charge_active_text`. | [Komponente](../frontend/tests/fixed-time-charging.test.ts), [Backend](../tests/test_fixed_time_charge.py), [WebSocket](../tests/test_fixed_time_dashboard.py) |
| Alle Niedrigtarife | Nur bei zeitvariablem Tarif wählbar. `charging_method: all_low_tariffs` nutzt alle Preisabschnitte unter dem Standardpreis bis zum Netzladeziel. | [WebSocket](../tests/test_all_low_tariffs_dashboard.py), [Browser](../frontend/browser/all-low-tariffs.spec.ts) |
| Festes Ziel und Bis zum Solarstrom | `switch.bridge_charge_enabled` wählt zwischen beiden Methoden. `number.timed_charge_min_soc` gilt nur beim festen Ziel. Mit Solarstart erscheinen Quelle, Mindestlademenge, SOC-Puffer und maximales Netzladeziel. Die Gesamtgrenze `number.max_soc` gilt auch für PV. | [Stromtarif][electricity-tests], [Ladeansichten][charging-tests] |
| Entladesperre nach Netzladung | Nach gemessener Netzladung gilt bei allen Laderegeln und manuellem Laden das ursprüngliche Ende des Niedrigtarifs. Ladeende, Neuplanung, Abschalten, Regelwechsel und Neustart geben die Entladung nicht vorzeitig frei. | [Alle Ladearten und Preisintervalle](../tests/test_grid_discharge_hold.py), [Bis zum Solarstrom](../tests/test_bridge_coordinator.py), [Entladesperre](../tests/test_timed_discharge_coordinator.py) |
| Monate und Speicherverluste | Zeitvariabel und bei fester Startzeit stehen zwölf `timed_charge_month_*` und drei Vorlagen zur Wahl. Nur geänderte Monate werden übernommen. Zeitvariabel ergänzt `storage_charging` die Rentabilitätsprüfung. | [Monatsentwurf](../frontend/src/components/ChargingRuleMonths.vue), [WebSocket](../tests/test_charging_rule.py) |
| Dynamische Laderegel | `select.price_charge_strategy` für Preisgrenze (`absolute`), Günstigste Stunden (`relative`), Nach Bedarf (`smart`) und Keine automatische Ladung (`off`). Bei den drei aktiven Strategien gemeinsames `number.max_soc` für Netz und Solar, Preis oder Stundenbudget, Neutralpreis unter „Weitere Einstellungen“. Für `smart` dort auch PV-Ertrag morgen und Anteil. | [Stromtarif][electricity-tests], [Preisplanung][tariff-price-tests] |
| Ladeplanung | Die Statuskarte zeigt bei zeitvariablem Tarif den Bedarf, die Entladeprognose und das Ladefenster. Bei dynamischem Tarif zeigt sie Aktivität, Preisladestatus, nächsten Start und angerechneten PV-Ertrag. Zeiten und Entscheidungen liefert das Backend. | [Stromtarif][electricity-tests], [Ladeplanung][charge-plan-tests] |

### Zeitvariable Ladeplanung

`TimeOfUseChargingSettings.vue` zeigt die bestätigte Regel mit Netzladeziel,
Gesamtgrenze, gegebenenfalls Startschwelle, aktiven Monaten und Speicherverlusten.
Während der Bearbeitung bleibt der gespeicherte Stand in der Statuskarte sichtbar.
`ChargePlan.vue` zeigt die Backend-Ergebnisse aus `bridge_charge_plan` ohne
eigenen Aktivierungsschalter. Bei `seasonal_forecast` stammt die Reichweite
aus `discharge_at` des Plans. Sonst erscheint die aktuelle Entladeprognose aus
`discharge_forecast`, sobald ihre Voraussetzungen erfüllt sind.
Sie setzt keine eingeschaltete Ladeautomatik voraus und bezeichnet die untere
Ladegrenze. Fehlende Daten führen zu keiner erfundenen Uhrzeit.

Nach bestätigter Entladesperre können sich Ziel, Lademenge und Ladeende
verringern. Die [Sitzungstests](../tests/test_bridge_session.py) prüfen
Mindestmenge und Puffer, die [Coordinator-Tests](../tests/test_bridge_coordinator.py)
prüfen den Übergang nach zwei Messungen und die Anzeige nach Ladeende.

## Verbrauchsprognose

[`ConsumptionView.vue`](../frontend/src/views/ConsumptionView.vue), Pfad
`verbrauchsprognose`, Anforderungen `REQ-CONSUMPTION-HISTORY` und
`REQ-BRIDGE-CHARGE`. Der Direktlink bleibt bei ausgeschalteter Aufzeichnung
verfügbar. Die Navigation markiert **Laden**.

| Bereich | Datenquelle und Bedienung | Prüfung |
| --- | --- | --- |
| Gerät und Rechte | `sax_power/dashboard/consumption/get` prüft das Leserecht auf `smartmeter_power`, `charge_power`, `discharge_power`, `soc`, `battery_capacity` und `bridge_charge_plan`. Änderungen über `consumption/change` erfordern zusätzlich Lese- und Steuerrecht auf `switch.bridge_charge_enabled` und eine gültige Revision. | [HA-WebSocket](../tests/test_dashboard_consumption.py) |
| Aufzeichnung und Planung | Unabhängig vom Hauptschalter aufzeichnen, separat für neue Pläne freigeben, gemeinsam deaktivieren. Löschen erfordert Bestätigung. Wartezustand, Schreibfehler und Wiederverbindung erhalten die serverseitige Zuordnung. | [Speicherung und Auswahl](../tests/test_consumption.py), [Modbus-Simulator und HA](../tests/test_vue_dashboard_e2e.py), [Browser](../frontend/browser/consumption.spec.ts) |
| Vorschau und Vergleichstage | Bedarf, Solarstart, verfügbare Energie, Netzladung und Grund für die Kurzzeitschätzung. Passende und ausgeschlossene Tage für die nächste Viertelstunde. Bestätigte Ladegrenzen bleiben wirksam. | [Coordinator](../tests/test_bridge_coordinator.py), [Rechenmodell](../tests/test_consumption.py) |
| Rückblick und Export | Messung und Prognose mit Lücken, Solarstart, Nacht oder freier Zeitraum, Tastaturbedienung, Tabelle, Abdeckung und mittlerer absoluter Fehler. Lokale Druckansicht mit optionaler Tabelle sowie UTF-8-CSV je Viertelstunde mit UTC-Versatz. | [Auswertung](../frontend/tests/consumption.test.ts), [Browser](../frontend/browser/consumption.spec.ts) |

## PV-Prognose

[`PvForecastView.vue`](../frontend/src/views/PvForecastView.vue) nutzt die
gemeinsame Statuskarte und zeigt die bestätigte Quelle. Der Editor bleibt
während eines Speichervorgangs gesperrt. Die Befehle liegen unter
`sax_power/dashboard/pv_forecast/` und gehören zu `REQ-PV-FORECAST`.

| Bereich | Datenquelle und Bedienung | Prüfung |
| --- | --- | --- |
| Quellenwahl | `get` liest Erträge, Modus und Revision. `save` übernimmt für Administratoren den aktiven Entwurf. Die inaktive Konfiguration bleibt erhalten. Bei einem Konflikt lässt sich die aktuelle Auswahl neu laden. | [WebSocket und Berechnung](../tests/test_internal_pv.py), [Entwürfe](../frontend/tests/pv-forecast.test.ts), [Browser](../frontend/browser/pv-forecast.spec.ts) |
| Interne Prognose | HA-Standort, Neigung, Kompasswinkel, kWp, Systemwirkungsgrad und optionales AC-Limit. Heute und morgen mit Leistungskurve und Stundentabelle, aktueller Schätzung, Restertrag, nächster Stunde und Stand des Wetterabrufs. Lücken und 0 kWh sind unterscheidbar. | [Berechnung und Zeitgrenzen](../tests/test_internal_pv.py), [Stundenwerte](../frontend/tests/pv-forecast.test.ts), [Neuladen](../tests/test_vue_dashboard_e2e.py) |
| Externe Sensoren | Energiesensoren für heute verbleibend und morgen, Zuordnung der `pv_forecast`-Anlage für den Solarstart. Die Auswahl für die Ladepause bleibt unabhängig vom Tarif. | [Quellenwechsel](../tests/test_dashboard_grid_serving_source.py), [Solarstart](../tests/test_pv_bridge_forecast.py), [Browser](../frontend/browser/pv-forecast.spec.ts) |
| Ladefunktionen | `sensor.grid_serving_forecast` liefert den Restertrag für die Ladepause. `sensor.charging_pv_forecast` zeigt intern den morgigen Ertrag. Bei interner Prognose entfallen die externen Auswahllisten in Laderegeln, Ladepause und Tarif. | [Ladeplanung](../tests/test_internal_pv.py), [Browser](../frontend/browser/pv-forecast.spec.ts) |

## Stromtarif

`ElectricityTariffView.vue`, Pfad `stromtarif`, Anforderung
`REQ-VUE-ELECTRICITY-TARIFF`. Beide Tarifarten verwenden die gleiche
Statuskarte für Bezugspreis und Einspeisevergütung. Preise und Quellen
werden unter **Tarif** geändert, die Netzladung unter **Laden**.

| Bereich | Datenquelle und Bedienung | Prüfung |
| --- | --- | --- |
| Aktiver Tarif | `tariff/get` bestätigt `tariff_type`. „Tarif wechseln“ öffnet einen Entwurf; erst „Tarif übernehmen“ aktiviert `time_of_use` oder `dynamic` über `tariff/configure`. Gespeicherte inaktive Profile bleiben erhalten. Ein unvollständiges Zielprofil wird mit ausgeschalteter Netzladung übernommen und anschließend eingerichtet. | [Stromtarif][electricity-tests], [Tarifkonfiguration][tariff-configuration-tests] |
| Gruppierte Tarifübersicht | Der aktuelle Preis bleibt beim Bearbeiten sichtbar. Preise & Zeiten zeigt bestätigte Zeitfenster oder die Preisquelle. Der Preisverlauf lässt sich aufklappen. Öffnen/Abbrechen aktiviert keine Automatik. | [Bedienkomponente](../frontend/tests/time-of-use-charging.test.ts), [Browser](../frontend/browser/time-of-use-usability.spec.ts) |
| Strompreis | Gleiche Tageskurve für beide Tarifarten aus `tariff/series`; dynamisch mit Heute/Morgen-Auswahl. Alle vorhandenen Tagespreise einschließlich Vergangenheit und negativer Preise, aktuelle Preisangabe, Jetzt-Markierung und Ladezustand. Fehlende Preise bleiben Lücken; fehlende Morgenpreise erhalten einen Hinweis. | [Preisreihen][price-series-tests], [Stromtarif][electricity-tests] |
| Diagrammbedienung | `TariffPriceChart.vue` nutzt reale Zeitgrenzen und HA-Zeitzone, auch für 23-/25-Stunden-Tage. Antippen, Pfeiltasten und eine aufklappbare Tabelle zeigen Preisdetails. Kein Zusammenziehen auf ausgewählte Ladestunden und keine künstliche Kurve aus einem einzelnen Sensorzustand. | [Stromtarif][electricity-tests], [Browser][browser-tests] |
| Preise & Zeiten: zeitvariabel | `TariffPlan.vue` zeigt bis zu acht tägliche Zeitfenster und kennzeichnet den laufenden Preis, ohne den Wert aus der Statuskarte zu wiederholen. Die Bearbeitung umfasst auch Standardpreis, Einspeisevergütung und bei externer Prognose die Quelle für den Solarstart. „Übernehmen“ oben und unten übernimmt das vollständige Profil über `tariff/configure`; „Abbrechen“ verwirft den Entwurf. | [Tarifpreisfenster][tariff-plan-tests], [Tarifkonfiguration][tariff-configuration-tests] |
| Preise & Zeiten: dynamisch | Strompreis-Sensor, Einspeisevergütung und bei externer Prognose der optionale Smart-PV-Sensor zuerst. Weitere Einstellungen enthalten Preisattribut, Einheit `auto`/`eur_kwh`/`ct_kwh`/`eur_mwh`/`ct_mwh` und anrechenbaren PV-Anteil 0–100 %. Vorhandene Sonderwerte bleiben erhalten und erkennbar. Profile halten getrennte PV-Quellen. Der Sensor muss gewünschte Steuern/Zuschläge selbst enthalten. | [Stromtarif][electricity-tests], [Tarifkonfiguration][tariff-configuration-tests] |

Alle Tarifbefehle liegen unter `sax_power/dashboard/tariff/`.
`tariff/get` ergänzt die bisherige TOU-Antwort um `profiles`, `can_configure`
und `automation_enabled`; `tariff/save` bleibt für die alte Tarifkarte verfügbar.
`tariff/configure` nimmt `entry_id`, `revision`, `tariff_type`, optional das
vollständige Zielprofil und optional `automation_enabled` an. Ein gemeinsamer
Regelentwurf kann `fixed_time_charging` oder `charging_method`, die je Methode
zulässigen `charging_settings`, `charging_months` und `storage_charging` enthalten.
Monate verwenden Schlüssel von `"1"` bis `"12"` und boolesche Werte. Ohne Profil
wird der gespeicherte Stand aktiviert. Aktive Administratorrechte, gültige
Einheiten, endliche Werte, vollständige Felder und aktuelle Revision werden
serverseitig geprüft. Ein Konflikt oder Verbindungsfehler erhält den Entwurf;
Speichern wird nicht automatisch wiederholt. Die Annahme der Konfiguration
bestätigt noch keine Geräteaktivität.

`tariff/series` erhält `entry_id` und `day` und liefert Tagesgrenzen, Zeitzone,
`now`, `current_price_ct_kwh`, `slots`, `gaps`, Status/Grund und Revision.
Dynamische Quellendaten erfordern zusätzlich deren Leseberechtigung. Der Tab
aktualisiert bei Tarif-/Quellenänderungen und alle 60 Sekunden ohne zusätzliche
Modbus-Abfragen; verspätete Antworten alter Einträge oder Verbindungen werden
verworfen. Preiseingaben und Anzeigen verwenden ct/kWh; bestehende Options und
Sensorattribute mit `*_eur_kwh` bleiben intern Euro.

Der Tarifeditor verwendet zugängliche Textfelder für `12:30` oder `1230`;
unvollständige Zeiten bleiben sichtbar unvollständig. Vorhandene Sekunden
werden erhalten. Bei der Übernahme stehen Hinweise zu fehlenden Preisen,
Zahlenformat, Wertebereich und Uhrzeiten am jeweiligen Feld. Der Fokus springt
zum ersten Fehler. Bei Überschneidungen sind die Zeiten aller beteiligten
Fenster markiert. Preisfenster und aktive Preisbewertung kommen aus dem
Backend. Die Tarifkarte steht ausschließlich unter Tarif.
Die Testdateien `time-of-use-charging.test.ts`, `charge-plan.test.ts` und
`tariff-plan.test.ts` sichern Ladebedienung, Erklärung und Preisfenster ab.

## Tarifvergleich

`TariffComparisonView.vue`, Pfad `tarifvergleich`, Anforderung
`REQ-VUE-TARIFF-COMPARISON`.

| Bereich | Verhalten | Prüfung |
| --- | --- | --- |
| Angebote | Fixpreis oder Standard-Arbeitspreis mit einem oder mehreren täglichen Zeitfenstern. Alle Angebote verwenden denselben Jahresverbrauch in kWh. | [Berechnung][tariff-comparison-tests], [Browser][tariff-comparison-browser] |
| Zeitfenster | Start und Ende, eigener Brutto-Arbeitspreis in ct/kWh und Anteil des Jahresverbrauchs je Fenster. Die Stunde allein wird zu `HH:00` ergänzt. Beim Kopieren bleiben Preis und Anteil erhalten, Start und Ende sind leer. Fenster über Mitternacht sind zulässig. Keine Überschneidung, Summe der Anteile höchstens 100 %. Der restliche Verbrauch kostet den Standard-Arbeitspreis. | [Berechnung][tariff-comparison-tests], [Browser][tariff-comparison-browser] |
| Jahreskosten | Ausgewiesen werden Verbrauchskosten, jährliche Grundgebühr und optionaler Bonus. Die Grundgebühr lässt sich in €/Monat oder €/Jahr eingeben. Der Bonus mindert die Kosten des ersten Jahres. | [Berechnung][tariff-comparison-tests], [Browser][tariff-comparison-browser] |
| Kostenverlauf | Das Diagramm zeigt die Jahreskosten je gültigem Tarif für verschiedene Verbräuche. Es lässt sich zwischen erstem Jahr und Folgejahren umschalten. | [Berechnung][tariff-comparison-tests], [Browser][tariff-comparison-browser] |
| PDF-Export | Lokaler A4-Druckbericht mit Tarifdetails, Vergleich der Jahreskosten und den Kostenkurven für beide Tarifjahre. Der Browser-Druckdialog bietet PDF als Ausgabeziel. | [Browser][tariff-comparison-browser] |
| Zustand | Home Assistant speichert bis zu vier Tarifentwürfe und den gemeinsamen Jahresverbrauch pro Benutzerkonto und SAX-Config-Entry. Revisionen schützen den Stand bei mehreren Browsern. „Zurücksetzen“ entfernt die gespeicherten Angebote und erhält den Jahresverbrauch. Die Berechnung läuft im Browser ohne Geräteverbindung. | [WebSocket](../tests/test_dashboard_tariff_comparison.py), [Browser][tariff-comparison-browser] |

## Ladepause

`GridServingView.vue`, Pfad `netzdienliches-laden`, Anforderung `REQ-VUE-CHARGING`.

| Reihenfolge | Domain und Schlüssel | Darstellung und Verhalten | Prüfung |
| --- | --- | --- | --- |
| Hauptschalter | `switch.grid_serving_enabled` | „Automatik“ in der Statuskarte. | [Ladeansichten][charging-tests] |
| Ladepause, Beginn/Ende | `time.grid_serving_start`, `time.grid_serving_end` | Dieselbe Zeitfenster-Komponente mit verschiebbaren Start-/Endmarken, Minutenfeldern und gemeinsamer Übernahme unter Pausenregel → Bearbeiten. Die bestätigte Zeitspanne zeigt auf Deutsch ebenfalls „ Uhr“. | [Zeitfenster-Bedienung](#gemeinsame-zeitfenster-bedienung), [Ladeansichten][charging-tests] |
| Ladepause, PV-Quelle | `grid_serving_pv_forecast_sensor`, eigener `grid_serving/get`/`save`-Endpunkt | Intern wird der Restertrag angezeigt. Extern kann ein Administrator den Energiesensor mit Revisionsprüfung, sichtbarem Speicherstatus und Entwurfserhalt ändern. Andere Tarifquellen bleiben unverändert. | `tests/test_dashboard_grid_serving_source.py`, `frontend/tests/grid-serving-source.test.ts` |
| Ladepause, Prognose | `sensor.grid_serving_forecast` | Dynamischer `friendly_name` mit Tagesbezug und Einheit kWh; keine Berechnung in Vue. | [Ladeansichten][charging-tests]: Namenswechsel und nicht verfügbare Prognose |
| Ladepause, Schwelle | `number.grid_serving_forecast_threshold` | „Mindest PV-Prognose“ mit HA-`min`/`max`/`step` und kWh. | [Ladeansichten][charging-tests], [Controls][control-tests] |
| Ladepause, Status | `sensor.grid_serving_pause_status` | Kurzstatus ohne wiederholte Uhrzeiten oder Prognosewerte. „Jetzt aktiv“ erfordert `binary_sensor.grid_serving_active`. | [Ladeansichten][charging-tests]: Live-Status |
| Aktive Monate | `switch.grid_serving_month_1` bis `switch.grid_serving_month_12` | Kompakte Zusammenfassung und aufklappbare Quartalsauswahl mit zwölf Monaten in numerischer Reihenfolge. Nur HA-bestätigte Zustände; Fehler und fehlende Werte bleiben sichtbar. | [Ladeansichten][charging-tests]: Namen, getrennte Auswahlbereiche, Bedienung, Fehler/Verfügbarkeit, Kalenderwechsel |

Es gibt weder eine zusätzliche Einstellungen-Karte noch einen globalen
Max-SOC-Regler. Die Pausenentscheidung bleibt bei `REQ-GRID-SERVING-CHARGE`.

### Monatsauswahl der Ladepause

Die Komponente
[`MonthSelection.vue`](../frontend/src/components/MonthSelection.vue)
startet eingeklappt. Die Zusammenfassung zeigt bestätigte
aktive Monate samt Anzahl und fasst ausschließlich zusammenhängende Bereiche
zusammen, etwa „Januar, März–Mai, Oktober“. Auch Dezember und Januar bleiben
getrennt. Alle zwölf aktiven Monate ergeben „Ganzjährig“ (EN: „All year“).
„Keine Monate ausgewählt · Ganzjährig inaktiv“ setzt zwölf bekannte,
bestätigte `off`-Zustände voraus. Fehlende
Metadaten oder Zustände sowie `unknown` und `unavailable` werden ausdrücklich
markiert und niemals als abgewählte Monate gezählt.

„Ändern“ öffnet vier Quartalsgruppen mit jeweils drei frei schaltbaren Monaten.
„Schließen“ klappt die Auswahl wieder ein. Beides sendet keinen Service;
jeder Monat verwendet unmittelbar den vorhandenen einzelnen HA-Schalterservice.
Es gibt keinen zusätzlichen Speicherschritt. Zusammenfassung und Checkboxen
folgen ausschließlich bestätigten HA-Zuständen. Ausstehende Aktionen,
Servicefehler, fehlende Verbindung und Bedienbeschränkungen bleiben auch
eingeklappt erkennbar; eine zusätzliche Zeile „Bestätigter Wert“ entfällt.
Zusammenfassung, Quartale und Bedienung sind deutsch und englisch übersetzt.

### Gemeinsame Zeitfenster-Bedienung

`TimeWindowControl.vue` bedient das produktive Zeitpaar der Ladepause. Start und Ende bilden einen lokalen Entwurf. Die beiden
Marken auf einer 24-Stunden-Leiste lassen sich mit Maus, Touch und Tastatur
verschieben; Ziehen, Tastatur und Eingaben verwenden Minuten (HH:MM,
`step=60`, maximal 23:59). Alte Sekunden bleiben bis zur ersten Bearbeitung
in Bestätigung, Dauer und Fläche erhalten, ohne automatischen Schreibzugriff.
Nach einer Bearbeitung übernimmt der Service beide Grenzen als HH:MM:00. Tagesfenster bilden einen Abschnitt, Fenster
über Mitternacht zwei Abschnitte. Gleiche Grenzen bedeuten **leer**, nicht
ganztägig; beide Marken bleiben einzeln erreichbar.

**Übernehmen** sendet genau einen bestehenden Zeitfenster-Service mit
`device_id`, `start` und `end`. Beide Time-Entitäten müssen zum selben Gerät
gehören und bedienbar sein. Auch der Service prüft bei Benutzeraufrufen die
Rechte für beide Entitäten. Es gibt keine Zwischenprüfung aus einer neuen und
einer alten Grenze. Eine tatsächliche Überschneidung mit dem anderen Fenster
in gemeinsamen aktiven Monaten leert nach bestehender Backend-Regel beide
Grenzen und erzeugt eine HA-Benachrichtigung.

Die gemeinsame Bestätigungszeile stammt aus `hass.states`; die erfolgreiche
Serviceantwort allein ersetzt keinen bestätigten Wert. Ändert HA eine Grenze,
etwa durch eine Automation, wird das gesamte Entwurfspaar auf den aktuellen
HA-Stand gesetzt. Andere Telemetrie erhält die Eingabe. Ausstehende Aktionen
und Fehler werden mit beiden Entitäten geteilt. Ungültige Eingaben, fehlende
oder nicht verfügbare Grenzen, Rechteentzug und Verbindungsverlust sperren die
Übernahme. Eine vorhandene gültige Grenze bleibt in der Bestätigungszeile
sichtbar. Geleerte oder unbekannte Zeiten können über die nativen
HA-Time-Entitäten korrigiert werden. Fehler lösen keinen automatischen
Schreibversuch aus.

| Vorhandener Zeitbezug | Umfang der Umstellung |
| --- | --- |
| Bisheriges Netzladefenster: `timed_charge_start` / `timed_charge_end` | Native HA-Entitäten/Services bleiben für andere Tarifarten erhalten; kein eigener Dashboard-Tab. |
| Netzdienliche Ladepause: `grid_serving_start` / `grid_serving_end` | Dieselbe Komponente, Übernahme über `set_grid_serving_window`. |
| Laden, dynamisch: geplanter nächster Start | Nur Anzeige aus HA. |
| Tarif: Tarifpreisfenster | Ausklappbarer Editor für Standardpreis, Einspeisevergütung und bis zu acht tägliche Zeitfenster; atomare Übernahme mit Revisionsprüfung. |
| Bilanz: Anfangs- und Enddatum | Recorder-Datumsfilter, weiterhin Datumseingaben. |
| TOU-Preisfelder im HA-Optionsflow | Entfallen; Eingabe ausschließlich im Dashboard. |
| Einzelzeit in der Controls-Entwicklungsvorschau | Komponentendemonstration, kein weiteres produktives Zeitfenster. |

Zur Abnahme gehören Tages-, Mitternachts- und leere Fenster, vorhandene Altsekunden ohne Schreibaktion,
Maus-/Touch-/Tastaturbedienung, Fokus und einzeln erreichbare Marken sowie
DE/EN und helle/dunkle Themes auf Smartphone und Desktop. Der HA-Kontext muss
atomare Payloads, gemeinsame Aktionssperren, verzögerte HA-Bestätigung und
Änderungen von Entitäten, Geräten, Rechten oder Verbindung abdecken. Native
HA-Servicetests prüfen die Rechte beider Grenzen und die bestehende
Überschneidungsreaktion. Die unten aufgeführten historischen CI-Ergebnisse
und Screenshots belegen diese neue Bedienung noch nicht; der neue
Abschlussnachweis wird erst nach dem zugehörigen Testlauf ergänzt.

## Bilanz

`SavingsView.vue`, Pfad `ersparnis`, Anforderung `REQ-VUE-SAVINGS`.
Geldbeträge und Tarifpreise in ct/kWh haben zwei Nachkommastellen; gerundet
wird erst für die Anzeige. Die Geldbilanz teilt gemessene Energieintervalle an
beobachteten Tarif-/Preisgrenzen. Verspätete Prognosen bewerten frühere Lücken
nicht nachträglich; bereits gebuchte Beträge bleiben erhalten. Die
Amortisation und Recorder-Auswertung bauen auf dieser Bilanz auf.
[Intervalltests][price-interval-tests] prüfen Grenzen, Tarifwechsel und Preislücken.

| Block, Reihenfolge | Domain/Schlüssel bzw. Attribute | Sichtbarkeit und Bedeutung | Prüfung |
| --- | --- | --- | --- |
| Amortisation | `binary_sensor.economics_investment_configured` | `off`: Konfigurationshinweis; `on`: vorhandene Amortisationsdaten. Ein fehlender/unbekannter Zustand erfindet weder Kosten noch Fortschritt. | [Ersparnis][savings-tests]: fehlende Investition und fehlende optionale Entitäten |
| Fortschritt | `sensor.economics_amortization_progress` | Fortschrittsbalken mit Text und zugänglichem Meter; nur die grafische Breite wird auf 0–100 % begrenzt. | [Ersparnis][savings-tests]: Genauigkeit und fehlender Wert |
| Restbetrag | `sensor.economics_remaining_to_payback` | Eigene Zeile, wenn die Entity existiert. | [Ersparnis][savings-tests]: Blockreihenfolge und Geldformat |
| Vorlaufbetrag | `sensor.economics_roi`, Attribut `prior_result_eur`, Fallback `prior_result_eur_formatted` | „Bereits vor Bilanzbeginn berücksichtigt“; verändert keine Kalender-/Zeitraumstatistik. | [Ersparnis][savings-tests], [Recorder-Adapter][statistics-tests] |
| Netto-Ergebnis | `sensor.economics_net_savings` | Bilanzierter, auch negativer Wert. Fehlt die Entity, entfallen ihre Detailzeile, Kalenderwerte, freie Auswertung und sämtliche Statistikabfragen. | [Ersparnis][savings-tests]: negative Werte und fehlende Ergebnis-Entity |
| Bilanzbeginn | `sensor.economics_status`, Attribut `economics_started_at` | Lokalisierter Zeitpunkt; Recorder-Historie kann später beginnen. | [Ersparnis][savings-tests]: lokale Zeit und optionale Zeile |
| Zeitraumwahl | Recorder von `economics_net_savings`: `change` für Tag, Woche, Monat, Jahr | Genau ein Ergebnis für Heute, Woche, Monat, Jahr oder Zeitraum mit Datumsangabe, HA-Kalendergrenzen und konfigurierter Wochenbeginn. Keine rollierende Bilanz und keine Differenz eigener Live-Werte. | [Recorder-Adapter][statistics-tests]: Vergleich mit denselben nativen Recorder-Abfragen |
| Freier Zeitraum | Ein Paar `start_date`/`end_date`, Recorder-`change` derselben Netto-Entity | Beide Tage vollständig in HA-Zeitzone; ausdrücklich übernehmen. Ein Zeitraum steuert Kennzahl und Balkendiagramm, inklusive negativer Werte und Datenlücken. | [Ersparnis][savings-tests], [Recorder-Adapter][statistics-tests], [Browser][browser-tests] |
| Diagramm | Native `statistics_during_period`-Buckets mit `start`, `end`, `change` | Stunden/Tage/Monate entsprechend der Auswahl; reale zeitliche Positionen auch bei DST/Lücken; beschriftetes SVG plus aufklappbare Tabelle. | [Ersparnis][savings-tests], [Recorder-Adapter][statistics-tests], [Browser][browser-tests] |
| Erklärung | „Hinweise zur Berechnung und Datenbasis“ | Anfangs eingeklappt; erklärt Netto-Bilanz, Aufzeichnungsbeginn, negative Werte, fehlende Historie und Bilanzneustart. | [Ersparnis][savings-tests] |
| Wirtschaftsstatus | `sensor.economics_status` | `active`: kein Hinweis. `disabled`, `price_unavailable`, `origin_unavailable`, `partial_price_coverage`, `storage_error`: je ein passender Hinweis. Fehlend/unknown/unavailable/unbekannter Status: ein Verfügbarkeitshinweis. | [Ersparnis][savings-tests]: alle Statuszweige |

### Native Recorder-Semantik

Der authentifizierte Befehl `sax_power/dashboard/statistics` löst ausschließlich
die Netto-Ersparnis des angefragten SAX-Eintrags auf. Er prüft Leseberechtigung
und Zuordnung vor und nach der asynchronen Datenbankabfrage. Er verwendet den
Recorder-Executor und folgende native HA-Auswertungen:

| Auswertung | Native Funktion und Grenzen | Nachweis |
| --- | --- | --- |
| Kalenderkennzahlen | `resolve_period` für Tag/Woche/Monat/Jahr, dann `statistic_during_period(..., {"change"}, ...)`; `first_weekday` aus HA-Einstellung beziehungsweise Sprache. | [Recorder-Adapter][statistics-tests]: Kalenderdaten und Wochenbeginn |
| Freie Kennzahl | `statistic_during_period`; lokale Mitternacht am Anfang, exklusives Ende am Folgetag. | [Recorder-Adapter][statistics-tests]: exakt dieselbe Datenbank und dieselben Grenzen |
| Freier Graph | `statistics_during_period`; native Energy-Endgrenze eine Millisekunde vor der Folgemitternacht, Auflösungsheuristik aus HA-`getSuggestedPeriod` auf den gewählten HA-lokalen Kalendertagen. | [Recorder-Adapter][statistics-tests]: Stunden-, Tages- und Monatsauswahl |
| Sommerzeit | Europa/Berlin, 29.03.2026 mit 23 Stunden, 25.10.2026 mit 25 Stunden; auch mehrtägige Auswahl über den Wechsel. | [Recorder-Adapter][statistics-tests]: parametrisierte echte Recorder-Fixtures |
| Negatives Ergebnis und Neustart | Signierte `change`-Werte einschließlich `state_class=total` und geändertem `last_reset`. | [Recorder-Adapter][statistics-tests]: echte Sensor-/Recorder-Kompilierung |
| Fehlende Daten und Sicherheit | Kein Ersatz aus dem Live-Sensor; explizite leere Ergebnisse, fehlender Recorder, Rechteentzug, umbenannte/entfernte Entity und Fehler. | [Recorder-Adapter][statistics-tests], [Ersparnis][savings-tests] |
| Aktualisierung | `recorder_5min_statistics_generated`, Reconnect oder manuell. Verspätete Antworten einer alten Auswahl bzw. Verbindung werden verworfen. | [Ersparnis][savings-tests]: Race-, Abmelde- und Reconnect-Fälle |

Eine Kennzahl kann bereits eine jüngere Fünf-Minuten-Randperiode enthalten,
während im Graphen nur die abgeschlossenen Stunden sichtbar sind. Das entspricht
den nativen HA-Karten. Die Kennzahl wird daher **nicht aus Balken summiert**.
Vorlaufbeträge erzeugen keine Recorder-Vorgeschichte. Ohne Aufzeichnung, etwa
bei ausgeschlossenem Sensor, bleibt die Auswertung leer beziehungsweise nicht
verfügbar. Ein kontrollierter Bilanzneustart kann signierte Änderungen beider
Bilanzabschnitte innerhalb derselben Auswahl ergeben.

Die Kalendergrenzen und Auflösungsentscheidung des Adapters verwenden bewusst
die konfigurierte **HA-Zeitzone**. Das native HA-Frontend kann bei der
Auflösungsentscheidung die Browser-Zeitzone berücksichtigen. Bei davon
abweichender Browser-Zeitzone wird daher keine identische Wahl der
Balkenauflösung behauptet. Die Recorder-Tests belegen die gleichen Ergebnisse
für dieselben Grenzen und dieselbe angeforderte Auflösung, einschließlich
der Sommerzeitfälle in Europa/Berlin.

## Lebenszyklus, Migration und Reparaturen

| Fall | Erwartetes Verhalten | Prüfung |
| --- | --- | --- |
| Neuinstallation und Bestandsinstallation | Das Dashboard wird automatisch angelegt; Setup und Optionen bieten keine Auswahl. Auch eine frühere Abwahl verhindert die Einrichtung nicht. | [Config Flow](../tests/test_config_flow.py), [Initialisierung](../tests/test_init.py) |
| Integration aktivieren/deaktivieren, Reload, Unload, Neustart | Ein Panel SAX Power, einmalige statische Route pro HA-Lauf; Abschalten entfernt nur den eigenen Eintrag. | [Panel-Lebenszyklus][lifecycle-tests], [Dashboard-Reparaturen][repair-tests], [Neustart][restart-tests] |
| HA-Zustände und Bedienung | Zwei echte HA-WebSocket-Clients prüfen Dashboard-Metadaten und reguläre HA-Services. Das Öffnen liest/schreibt keine zusätzlichen Register; eine Aktion verursacht genau ihren bestehenden Geräteaufruf. | [HA-E2E mit Modbus-Simulator][ha-e2e-tests] |
| Legacy-Migration | `create_dashboard`, `dashboard_update_dismissed` und `vue_dashboard_enabled` werden aus Entry-Daten und Optionen entfernt; `dashboard_outdated_<entry_id>` wird aus der Issue Registry entfernt. Gespeicherte HA-/Lovelace-Dashboards samt Karten bleiben erhalten. | [Initialisierung](../tests/test_init.py), [Config Flow](../tests/test_config_flow.py) |
| Entfernte Implementierung | Kein Lovelace-Builder, keine Create-/Reinstall-Services, kein Veraltet-Reparaturflow und keine Lovelace-Abhängigkeit. Die aktuelle Oberfläche zeigt keinen parallelen Dashboard-Einstieg. | [HA-E2E][ha-e2e-tests], [Panel][panel-tests], [Browser][browser-tests], [Paket-Worker][package-worker] |
| Bundlewechsel | SHA-256 erkennt neue Inhalte auch bei unveränderter Manifestversion; registriert erst bei Bestätigung den aktuellen Stand. Anschließendes vollständiges Browser-Neuladen ist ein eigener Dialogschritt. | [Dashboard-Reparaturen][repair-tests], [Paket-Worker][package-worker] |
| Ablehnen, Fehler, alter Dialog | Ablehnen unterdrückt nur denselben Stand. Fehler sind wiederholbar; ein alter Dialog quittiert kein neues Update. Fremde Panels, deaktivierte/entfernte Einträge und Reconfigure sind berücksichtigt. | [Dashboard-Reparaturen][repair-tests], [Panel-Lebenszyklus][lifecycle-tests] |

Der native HA-E2E-Test verwendet einen **lokalen Modbus-TCP-Simulator**, keine
physische Batterie. Die Browserprüfungen verwenden einen simulierten HA-Kontext.
Zusammen prüfen sie Darstellung/Bedienung und deren echte HA-Protokoll- und
Integrationsgrenze; ein vollständiger Browserlauf gegen eine produktive
HA-Installation wird dadurch nicht behauptet.

## Build-, Browser- und Paketprüfungen

CI prüft die HA-Anbindung mit Python 3.14 in zwei getrennten Umgebungen.
Die HACS-Mindestversion **2026.8.2** verwendet Frontend **20260729.7**.
Für **2026.11.2** wird Frontend **20261028.6** installiert.
Die Paketversionen stehen in [requirements_test.txt](../requirements_test.txt)
und [requirements_test_2026_11.txt](../requirements_test_2026_11.txt).

| Prüfung | Umfang und Ausführung |
| --- | --- |
| Python | `pytest -v`, `ruff check custom_components scripts tests`, `black --check custom_components scripts tests`; reale Hardwaretests werden ohne verfügbares Testgerät übersprungen. |
| Frontend | Im Verzeichnis `frontend`: `npm ci`, `npm run check`, `npm test`, `npm run build`; Build enthält den Test des echten ES-Moduls ohne Node-Laufzeitglobals im Browser. |
| Chromium | `npx playwright install --only-shell chromium`, dann `npm run test:browser -- --project='desktop-*' --project='mobile-*'`. Alle Szenarien laufen auf dem Desktop in DE/hell, zusätzlich auf dem Smartphone in EN/dunkel außer bei `@logic`. Für `@matrix` kommen Desktop EN/dunkel und Smartphone DE/hell hinzu. |
| WebKit auf macOS | `npx playwright install webkit`, dann `npm run test:browser -- --project='webkit-*'`. Die [Konfiguration](../frontend/playwright.config.ts) ergänzt für `@webkit` die deutsche und für `@webkit-both` beide Sprachvarianten. Dazu gehören die Tastaturprüfungen für Zahlen und Zeiten, der Tarifvergleich, der Export und das Prognoselayout. |
| Browserdaten | `browser/server.mjs` liefert das **Produktionsbundle** unter `127.0.0.1:5190`; eine ausdrücklich als Simulation gekennzeichnete HA-Fixture liefert die Testzustände. Geprüft werden alle Tabs, Bedienung, Fokus/Tastatur, History/Reload, Fehler, Reconnect, Zeitfenster und Datumswahl. |
| CI-Artefakte | `vue-dashboard-browser-report` enthält die Screenshots aller acht Seiten bei 1440×1000 und 390×844 Pixeln in DE/hell und EN/dunkel. `vue-tariff-webkit-macos-report` enthält den WebKit-Bericht. Beide Läufe sichern bei Fehlern Screenshots und DOM-Traces. |
| Reproduzierbarkeit | CI baut aus `package-lock.json` und vergleicht das komplette Verzeichnis `custom_components/sax_power/frontend` mit Git. Keine nicht eingecheckten Zusatzassets; Vue und Styles sind im lokalen Modul enthalten. |
| Saubere Installation | [Pakettests][package-tests] installieren ein GitHub-Stable-Quellarchiv mit Wurzelpräfix sowie ein Snapshot-ZIP in getrennte temporäre Bäume und starten isolierte Python-Prozesse. |

Ein tatsächlich heruntergeladenes Paket wird vom Repository-Root aus geprüft:

```sh
.venv/bin/python -I scripts/verify_dashboard_package.py /tmp/sax-power-paket.zip
```

[Der Helper](../scripts/verify_dashboard_package.py) benötigt die Python-
Testabhängigkeiten auf dem Testrechner. Sein [Worker][package-worker] prüft
Paketimporte ohne Repository-Fallback, Manifest, Lizenz, DE/EN-Übersetzungen,
die echte lokale HA-HTTP-Auslieferung des Bundles und den nativen
Reparaturablauf nach einem Bundlewechsel. Die neuen HTTP-Bytes müssen zur
neuen Hash-URL passen. Node, Entwicklungsserver, CDN und Modbus werden dabei
nicht benötigt. Das JSON-Ergebnis enthält Manifestversion, ZIP-SHA-256,
Asset-SHA-256, Dateianzahl und Ergebnis. Die JS-Ausführung selbst wird separat
im Produktionsmodul- und Browserlauf geprüft.

### Bestätigung der Softwarekonfiguration

[test_control_response.py](../tests/test_control_response.py) und
[test_vue_dashboard_e2e.py](../tests/test_vue_dashboard_e2e.py) prüfen die
Software-Entity- und Software-Serviceaufrufe bei blockierter Geräteauswertung:
Serviceantwort und HA-Zustandsereignis müssen vor Freigabe der Sperre eintreffen.
Die Tests sichern auch die gemeinsame Auswertung aufeinanderfolgender
Änderungen, Speicherung, getrennte Aktivitätsbestätigung und die Ablehnung
nach Shutdown vor einer Mutation ab. Der Hinweis auf eine ausstehende
Serviceantwort bleibt dadurch nicht wegen eines Modbus-Zugriffs stehen.

### Dashboard-Screenshots

Die Aufnahmen zeigen das ausgelieferte Vue-Bundle in Chromium. Alle Gerätewerte,
Preisreihen, Prognosen und Bilanzdaten sind synthetisch.
Die Desktopansicht ist 1440 Pixel breit,
die mobile Ansicht 390 Pixel. Die Bestätigungen zeigen jeweils den Dialog.
Die [Anleitung für neue Aufnahmen](../.agents/skills/sax-dashboard-docs/SKILL.md)
beschreibt die verwendete Vorschau.

Für das [Nachtbeispiel](../README.md#eine-nacht-mit-sax-power) berechnet
[`plan_bridge_charge`](../custom_components/sax_power/domain/bridge_charge.py)
zwei Pläne für den 13. September 2026 um 22 Uhr in Europe/Berlin. Beide
verwenden 5,3 kWh Kapazität, 50 % Ladestand, 0 % Mindestladestand und Puffer,
80 % Ladegrenze, 3 kW maximale Ladeleistung und 1 kWh Mindestlademenge.
Der Niedertarif gilt von 00:00 bis 06:00 Uhr, die PV deckt den Bedarf laut
Prognose ab 07:00 Uhr. Nur die mittlere Entladeleistung der letzten 15 Minuten
wechselt zwischen 530 W und 265 W. Die Vorschau zeigt die ersten Pläne vor
der Bestätigung der Netzladung im simulierten Home Assistant.

| Ansicht | Desktop, Deutsch, hell | Smartphone, Englisch, dunkel |
| --- | --- | --- |
| Assistent beim ersten Start | [Screenshot](images/vue-einrichtung-desktop-light-de.png) | [Screenshot](images/vue-einrichtung-mobile-dark-en.png) |
| Übersicht mit Ladeleistung und Energieflüssen | [Screenshot](images/vue-allgemein-desktop-light-de.png) | [Screenshot](images/vue-allgemein-mobile-dark-en.png) |
| Entladung mit 530 W, Verbrauchsprognose 2,49 kWh bis 07:15 Uhr | [Screenshot](images/vue-verbrauchsbedarf-desktop-light-de.png) | [Screenshot](images/vue-verbrauchsbedarf-mobile-dark-en.png) |
| Netzladung mit 1,82 kW | [Screenshot](images/vue-netzladung-desktop-light-de.png) | [Screenshot](images/vue-netzladung-mobile-dark-en.png) |
| Nettorückspeisung bei zwei Wallboxen | [Screenshot](images/vue-rueckspeisung-desktop-light-de.png) | [Screenshot](images/vue-rueckspeisung-mobile-dark-en.png) |
| Nachtbeispiel mit Glasgehäuse, 4,77 kWh bis 07:00 Uhr | [Screenshot](images/vue-abend-glas-desktop-light-de.png) | [Screenshot](images/vue-abend-glas-mobile-dark-en.png) |
| Gerätedetails | [Screenshot](images/vue-geraetedetails-desktop-light-de.png) | [Screenshot](images/vue-geraetedetails-mobile-dark-en.png) |
| PV und Wallboxen bearbeiten | [Screenshot](images/vue-messquellen-desktop-light-de.png) | [Screenshot](images/vue-messquellen-mobile-dark-en.png) |
| Laden bei 530 W – 1,63 kWh im Niedertarif geplant | [Screenshot](images/vue-laden-desktop-light-de.png) | [Screenshot](images/vue-laden-mobile-dark-en.png) |
| Laden bei 265 W – keine Ladung nötig | [Screenshot](images/vue-laden-ohne-netzladung-desktop-light-de.png) | [Screenshot](images/vue-laden-ohne-netzladung-mobile-dark-en.png) |
| Verbrauchsprognose | [Screenshot](images/vue-verbrauchsprognose-desktop-light-de.png) | [Screenshot](images/vue-verbrauchsprognose-mobile-dark-en.png) |
| PV-Prognose mit Dachfläche und Stundenverlauf | [Screenshot](images/vue-pv-prognose-desktop-light-de.png) | [Screenshot](images/vue-pv-prognose-mobile-dark-en.png) |
| PV-Prognose mit externen Sensoren | [Screenshot](images/vue-pv-extern-desktop-light-de.png) | [Screenshot](images/vue-pv-extern-mobile-dark-en.png) |
| Stromtarif: zeitvariabel | [Screenshot](images/vue-stromtarif-desktop-light-de.png) | [Screenshot](images/vue-stromtarif-mobile-dark-en.png) |
| Regeleditor – alle Niedrigtarife | [Screenshot](images/vue-stromtarif-ladearten-desktop-light-de.png) | [Screenshot](images/vue-stromtarif-ladearten-mobile-dark-en.png) |
| Festes Ziel und Startschwelle | [Screenshot](images/vue-laderegel-fest-desktop-light-de.png) | [Screenshot](images/vue-laderegel-fest-mobile-dark-en.png) |
| Feste Startzeit | [Screenshot](images/vue-laderegel-startzeit-desktop-light-de.png) | [Screenshot](images/vue-laderegel-startzeit-mobile-dark-en.png) |
| Monate und Wirkungsgrad | [Screenshot](images/vue-laderegel-monate-desktop-light-de.png) | [Screenshot](images/vue-laderegel-monate-mobile-dark-en.png) |
| Bis zum Solarstrom | [Screenshot](images/vue-laderegel-solar-desktop-light-de.png) | [Screenshot](images/vue-laderegel-solar-mobile-dark-en.png) |
| Stromtarif: dynamisch | [Screenshot](images/vue-stromtarif-dynamisch-desktop-light-de.png) | [Screenshot](images/vue-stromtarif-dynamisch-mobile-dark-en.png) |
| Dynamischer Preisverlauf mit ausgewählter Stunde | [Screenshot](images/vue-preisverlauf-desktop-light-de.png) | [Screenshot](images/vue-preisverlauf-mobile-dark-en.png) |
| Preisgrenze und Schonung | [Screenshot](images/vue-stromtarif-ladehilfe-desktop-light-de.png) | [Screenshot](images/vue-stromtarif-ladehilfe-mobile-dark-en.png) |
| Nach Bedarf und PV-Ertrag morgen | [Screenshot](images/vue-laderegel-bedarf-desktop-light-de.png) | [Screenshot](images/vue-laderegel-bedarf-mobile-dark-en.png) |
| Laden – dynamischer Ladeplan und PV-Energie | [Screenshot](images/vue-stromtarif-prognose-desktop-light-de.png) | [Screenshot](images/vue-stromtarif-prognose-mobile-dark-en.png) |
| Speicher ausschalten – Bestätigung | [Screenshot](images/vue-storage-confirm-off-desktop-light-de.png) | [Screenshot](images/vue-storage-confirm-off-mobile-dark-en.png) |
| Speicher einschalten – Bestätigung | [Screenshot](images/vue-storage-confirm-on-desktop-light-de.png) | [Screenshot](images/vue-storage-confirm-on-mobile-dark-en.png) |
| Tarifvergleich mit Kostenverlauf | [Screenshot](images/vue-tarifvergleich-desktop-light-de.png) | [Screenshot](images/vue-tarifvergleich-mobile-dark-en.png) |
| Ladepause außerhalb des Zeitfensters | [Screenshot](images/vue-netzdienliches-laden-desktop-light-de.png) | [Screenshot](images/vue-netzdienliches-laden-mobile-dark-en.png) |
| Aktive Ladepause mit Restprognose | [Screenshot](images/vue-ladepause-aktiv-desktop-light-de.png) | [Screenshot](images/vue-ladepause-aktiv-mobile-dark-en.png) |
| Pausenregel mit Zeitleiste | [Screenshot](images/vue-ladepause-zeiten-desktop-light-de.png) | [Screenshot](images/vue-ladepause-zeiten-mobile-dark-en.png) |
| Bilanz für heute | [Screenshot](images/vue-ersparnis-desktop-light-de.png) | [Screenshot](images/vue-ersparnis-mobile-dark-en.png) |
| Bilanz für 14 Tage mit positiven und negativen Tageswerten | [Screenshot](images/vue-bilanz-zeitraum-desktop-light-de.png) | [Screenshot](images/vue-bilanz-zeitraum-mobile-dark-en.png) |

<details>
<summary>Gemeinsamen Stromtarif mit beiden Tarifarten anzeigen</summary>

![Stromtarif mit zeitvariablem Tarif und simulierten HA-Daten](images/vue-stromtarif-desktop-light-de.png)

![Stromtarif mit dynamischem Tarif und simulierten HA-Daten](images/vue-stromtarif-dynamisch-desktop-light-de.png)

</details>

[metadata-tests]: ../tests/test_dashboard_api.py
[ha-tests]: ../frontend/tests/ha.test.ts
[control-tests]: ../frontend/tests/controls.test.ts
[control-response-tests]: ../tests/test_control_response.py
[general-tests]: ../frontend/tests/general.test.ts
[charging-tests]: ../frontend/tests/charging.test.ts
[tariff-plan-tests]: ../frontend/tests/tariff-plan.test.ts
[charge-plan-tests]: ../frontend/tests/charge-plan.test.ts
[savings-tests]: ../frontend/tests/savings.test.ts
[panel-tests]: ../frontend/tests/panel.test.ts
[browser-tests]: ../frontend/browser/dashboard.spec.ts
[statistics-tests]: ../tests/test_dashboard_statistics.py
[ha-e2e-tests]: ../tests/test_vue_dashboard_e2e.py
[lifecycle-tests]: ../tests/test_vue_dashboard.py
[repair-tests]: ../tests/test_vue_dashboard_repairs.py
[package-tests]: ../tests/test_frontend_package.py
[package-worker]: ../scripts/dashboard_package_smoke.py
[restart-tests]: ../tests/test_vue_dashboard_restart.py

[electricity-tests]: ../frontend/tests/electricity-tariff.test.ts
[tariff-comparison-tests]: ../frontend/tests/tariff-comparison.test.ts
[tariff-comparison-browser]: ../frontend/browser/tariff-comparison.spec.ts
[tariff-configuration-tests]: ../tests/test_dashboard_tariff_configuration.py
[price-series-tests]: ../tests/test_dashboard_price_series.py
[tariff-control-tests]: ../tests/test_electricity_tariff_control.py
[tariff-price-tests]: ../tests/test_electricity_tariff_prices.py
[price-interval-tests]: ../tests/test_economics_price_intervals.py
