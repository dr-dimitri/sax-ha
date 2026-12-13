<p align="center">
  <img src="custom_components/sax_power/brand/logo.png" alt="SAX Power Home" width="160">
</p>

# SAX Power Home für Home Assistant

Verbinde deinen **SAX Power Home oder Home Plus** mit Home Assistant.
Im Dashboard siehst du, wie viel Strom dein Speicher gerade aufnimmt oder
abgibt. Du kannst günstige Stunden zum Laden nutzen, Platz für Solarstrom
lassen und deine Ersparnis prüfen.

Die Integration läuft lokal über Modbus TCP. Du richtest sie in der
Oberfläche ein und brauchst dafür weder Cloud-Konto noch YAML.

[Installation](#installation) · [Einrichtung](#einrichtung) ·
[Dashboard](#dashboard) · [Tarif](#stromtarif) · [Laden](#ladefunktionen) ·
[Ladepause](#netzdienliches-laden) · [Bilanz](#bilanz) ·
[Automationen](#aktionen-für-automationen) · [Fehlersuche](#diagnose-und-fehlersuche)

![Übersicht mit Leuchtring, Ladezustand, Einspeisung, Zelltemperatur, Strompreis, Ladepause und Tagesbilanz](docs/images/vue-allgemein-desktop-light-de.png)

## Installation

Du brauchst **Home Assistant ab 2026.8.2** und einen Speicher mit aktiviertem
Modbus TCP im selben Netzwerk. Pro Home-Assistant-Installation wird ein
SAX-Speicher unterstützt. Für erweiterte Messwerte und Ladefunktionen brauchst
du SunSpec. Empfohlen sind Master V61 und Gateway V54 oder neuer.

1. Öffne in HACS **Integrationen → Benutzerdefinierte Repositories**.
2. Trage `https://github.com/dr-dimitri/sax-ha` ein und wähle **Integration**.
3. Suche **SAX Power Home**, installiere die Integration und starte Home Assistant neu.

Für die manuelle Installation kopierst du den Ordner
[`sax_power`](custom_components/sax_power) nach `custom_components` in deiner
Home-Assistant-Konfiguration und startest Home Assistant neu.

## Einrichtung

1. Öffne **Einstellungen → Geräte & Dienste → Integration hinzufügen**.
2. Suche **SAX Power** und gib die IP-Adresse deines Speichers ein.
3. Behalte die Standardwerte bei, wenn du am Speicher nichts geändert hast.
   Die Integration prüft die Verbindung. Du kannst die Netzladung auch später einrichten.
4. Öffne **SAX Power** in der Seitenleiste. Das Dashboard erscheint automatisch.

| Verbindung | Standardwert |
| --- | --- |
| TCP-Port | 502 |
| Slave-ID für Basic Mode | 64 |
| Slave-ID für SunSpec | 100 |
| Abfrage der Grundwerte | Alle 10 Sekunden |
| Positiver Zählerwert bedeutet Netzbezug | Aus |

Über **Neu konfigurieren** änderst du die Verbindung am bestehenden
Integrationseintrag. Unter **Konfigurieren** findest du weitere Optionen für
Preis- und Prognosesensoren sowie die Wirtschaftlichkeit.

## Dashboard

| Bereich | Was du dort tun kannst |
| --- | --- |
| **Übersicht** | Ladezustand prüfen, [Ladegrenze](#ladegrenze) ändern und **Gerätedetails** öffnen |
| **Laden** | [Netzladung einrichten](#ladefunktionen), Ladeplan prüfen und [Ladepause festlegen](#netzdienliches-laden) |
| **Tarif** | [Preise hinterlegen](#stromtarif) und [Angebote vergleichen](#tarifvergleich) |
| **Bilanz** | [Ersparnis und Amortisation](#bilanz) für verschiedene Zeiträume ansehen |

Auf **Laden**, **Ladepause**, **Tarif** und **Bilanz** siehst du zuerst den
aktuellen Stand. Auf breiten Bildschirmen findest du rechts daneben die
passenden Einstellungen oder Details, auf dem Smartphone direkt darunter.

Mit dem **Kreispfeil oben rechts auf der Speicherkarte** wechselst du zwischen
Leuchtring (Standard), Glasgehäuse und Lichtsegmenten. Dein Browser merkt sich
die Auswahl auch nach Updates. Wenn du die Websitedaten löschst oder den
Browser wechselst, startest du wieder mit dem Leuchtring. Ein Klick auf den
Ladezustand öffnet die Skala.

Die Karten **Strompreis**, **Ladepause** und **Bilanz heute** führen direkt
zur jeweiligen Ansicht. **Jetzt aktiv** erscheint erst, wenn die Ladepause
tatsächlich läuft. In den **Gerätedetails** findest du Energiezähler,
Zellkalibrierung, Systemdaten und den Speicherschalter. Ein- und Ausschalten
musst du bestätigen.
Geänderte Monate speichert Home Assistant sofort. Für Zahlen und Zeiten
klickst du auf **Übernehmen**. Ungültige Eingaben erkennst du am roten Rahmen.

Deine bisherigen Direktlinks funktionieren weiter. Alle
[Desktop- und Smartphone-Bilder](docs/vue-dashboard-parity.md#dashboard-screenshots)
zeigen Beispieldaten.

### Ladegrenze

Öffne **Übersicht → Ladegrenze**, gib den gewünschten Wert ein und wähle
**Übernehmen**. SOC steht für den Ladezustand des Speichers.

- **Max SOC** begrenzt die Ladung aus Netz und Photovoltaik (PV).
- Das **Netzladeziel** kann bei zeitgesteuerter Ladung niedriger liegen.
  So bleibt Platz für späteren Solarstrom.
- **Ladestart unter** legt beim festen Ziel fest, wann die Netzladung beginnen darf.

Erreicht der Speicher die globale Grenze, pausieren Laden und Entladen.
Im Ladefenster gilt das bis zum Ende des Fensters. Außerhalb gibt anhaltender
Netzbezug den Speicher wieder für den Hausverbrauch frei.

**Warum lädt der Speicher manchmal bis 100 %?** Am dritten Kalendertag nach der
letzten Vollladung kann die Zellkalibrierung die Grenzen vorübergehend auf 100 %
anheben. Sie nutzt die nächste reguläre Lademöglichkeit. Deine Werte bleiben
gespeichert. Termin und Status stehen in den [Gerätedetails](docs/images/vue-geraetedetails-desktop-light-de.png).

## Stromtarif

**Strompreis jetzt** zeigt den aktuellen Bezugspreis und die
Einspeisevergütung. Bei einem zeitvariablen Tarif mit aktiviertem
Speicherwirkungsgrad siehst du auch den Preis je nutzbarer Kilowattstunde
nach Speicherverlusten. Unter **Preisverlauf** öffnest du die Tageskurve.
Bei einem dynamischen Tarif kannst du auch **Morgen** auswählen.

Wähle unter **Tarif → Tarif wechseln** die passende Tarifart und bestätige mit
**Tarif übernehmen**. Öffne dann **Preise & Zeiten → Bearbeiten**. Dafür brauchst
du Administratorrechte. Gib die Brutto-Arbeitspreise und die Einspeisevergütung
in **ct/kWh** an. Erhältst du keine Vergütung, trage 0 ein.

| Tarif | Was du einträgst |
| --- | --- |
| [Zeitvariabel](docs/images/vue-stromtarif-desktop-light-de.png) | Standardpreis und bis zu acht tägliche Zeitfenster mit abweichenden Preisen. Der Standardpreis gilt in den übrigen Stunden. |
| [Dynamisch](docs/images/vue-stromtarif-dynamisch-desktop-light-de.png) | Einen Strompreis-Sensor mit allen Steuern und Zuschlägen. Die Integration ruft keine Preise beim Anbieter ab. |

Gib für jedes Zeitfenster Start, Ende und einen eigenen Arbeitspreis ein.
Zeitfenster können über Mitternacht reichen und dürfen sich nicht überschneiden.
Bei **Übernehmen** springt der Tarifeditor zum ersten fehlerhaften Feld.
Die Hinweise stehen direkt bei den Eingaben. Dein Entwurf bleibt erhalten.

Es gilt die Zeitzone von Home Assistant. Prüfe bei dynamischen Preisen, ob
Einheit und Vorschau stimmen. Unterstützt werden Euro oder Cent pro kWh oder MWh.
Eine manuelle Einheitenwahl rechnet keine Fremdwährung um.

**Übernehmen** speichert das Profil. Beim Wechsel bleiben die Einstellungen
des anderen Tarifs erhalten. Die Automatik bleibt beim Wechsel eingeschaltet,
wenn sie bereits aktiv und der neue Tarif vollständig ist. Andernfalls bleibt
sie aus. Einen reinen Festpreis für die Bilanz hinterlegst
du unter **Konfigurieren → Wirtschaftlichkeit**.

### Tarifvergleich

Öffne **Tarif → Tarifvergleich**. Gib deinen Jahresverbrauch ein und füge bis
zu vier Angebote mit Arbeitspreis, Grundgebühr und gegebenenfalls einem Bonus
hinzu. Bei zeitvariablen Angeboten schätzt du den Verbrauchsanteil je
Zeitfenster. Für den Rest gilt der Standardpreis.

Bei [3.600 kWh im Jahr](docs/images/vue-tarifvergleich-desktop-light-de.png)
kostet „Fest 30“ mit 200 € Bonus im ersten Jahr 1.009,00 €. „Nacht & Mittag“
kostet 1.013,70 €. Ab dem zweiten Jahr ist „Nacht & Mittag“ bei unverändertem
Verbrauch um 195,30 € pro Jahr günstiger.

Der Vergleich speichert deine Angaben in Home Assistant für dein Benutzerkonto.
Dein aktiver Tarif und die Ladesteuerung bleiben unverändert. **Kostenverlauf**
zeigt den Einfluss des Verbrauchs. **Als PDF exportieren** öffnet den Druckdialog.

## Ladefunktionen

1. Richte zuerst den [Stromtarif](#stromtarif) ein.
2. Öffne **Laden → Laderegeln → Bearbeiten**. Wähle die Ladeweise und stelle
   Ziel, Zeiten und gegebenenfalls die aktiven Monate ein.
3. Bestätige geänderte Zahlen und Startzeiten mit **Übernehmen**.
4. Schalte in der Karte **Netzladung** die **Automatik** ein.

Der Schalter zeigt die von Home Assistant bestätigte Einstellung. Ein
geplantes Zeitfenster zeigt, wann die Ladung vorgesehen ist. **Ladung läuft**
erscheint bei der Bedarfsplanung erst, wenn der Speicher tatsächlich lädt.

![Geplante Netzladung von 01:00 bis 02:00 Uhr mit Ladeziel, Reichweite, erwartetem Solarstrom, Laderegeln und Link zur Ladepause](docs/images/vue-laden-desktop-light-de.png)

### Welche Ladeweise passt zu mir?

| Dein Ziel | Ladeweise | Tarif |
| --- | --- | --- |
| Täglich zur selben Zeit beginnen | **Ab fester Uhrzeit** | Beide |
| In den günstigsten Zeitfenstern bis zu einem festen Ladestand laden | **Festes Netzladeziel** | Zeitvariabel |
| Nur den Bedarf bis zum nächsten Solarstrom decken | **Nur Bedarf bis Solarstrom** | Zeitvariabel |
| Jedes Fenster unter dem Standardpreis nutzen | **In allen Niedrigtarifen** | Zeitvariabel |
| Eine feste Preisobergrenze einhalten | **Bis zu einem festen Preis laden** | Dynamisch |
| Die günstigsten Stunden innerhalb von 24 Stunden nutzen | **Günstigste Stunden nutzen** | Dynamisch |
| Die Ladedauer an Speicherfüllung und Solarertrag anpassen | **Bedarfsgerecht laden** | Dynamisch |

**Ab fester Uhrzeit** beginnt die Ladung täglich zur eingestellten Zeit,
wenn das Netzladeziel noch nicht erreicht ist. Die Startschwelle entfällt.
Monatsauswahl, Ladegrenze und Vorrang für PV-Überschuss bleiben wirksam.
Nach Erreichen des Ziels wartet die Automatik bis zum nächsten täglichen Start.

### Zeitvariabel laden

Angenommen, dein günstigster Tarif gilt von 01:00 bis
05:00 Uhr. Du stellst die Startschwelle auf 40 %, das Netzladeziel auf 70 %
und die globale Ladegrenze auf 90 %. Fällt der Ladestand im Fenster unter
40 %, lädt der Speicher bis 70 % oder bis 05:00 Uhr. Anschließend kann
Solarstrom die restlichen 20 Prozentpunkte bis 90 % füllen.

Nach einer Netzladung mit festem Ziel bleibt die Entladung bis zum
Fensterende gesperrt. Ohne Preisunterschiede gilt der ganze Tag als günstig.

**In allen Niedrigtarifen** startet die Ladung dagegen zu Beginn jedes
Fensters unter dem Standardpreis, sofern der Ladestand unter dem Netzladeziel liegt.

<details>
<summary>Wann lohnt sich die Netzladung trotz Speicherverlusten?</summary>

Unter **Laden → Laderegeln → Bearbeiten** kannst du den Speicherwirkungsgrad
berücksichtigen. Bei 22 ct/kWh und 88 % Wirkungsgrad kostet die nutzbare
Kilowattstunde 25 ct. Mit **Nur wenn rentabel** lädt die Automatik nur,
wenn dieser Wert unter dem Standardpreis liegt.

[Ladearten, Wirkungsgrad und Monate im Dashboard](docs/images/vue-stromtarif-ladearten-desktop-light-de.png)

</details>

<details>
<summary>Wie richte ich „Nur Bedarf bis Solarstrom“ ein?</summary>

Wähle unter **Tarif → Preise & Zeiten → Bearbeiten** die Solarprognose für
die Ladeplanung aus der Integration `pv_forecast`. Wähle danach unter
**Laden → Laderegeln → Bearbeiten** die Ladeweise **Nur Bedarf bis Solarstrom**.

Die Planung schätzt aus dem Verbrauch der letzten 1 bis 15 Minuten, wie
viel Energie bis zum PV-Start fehlt. Dafür muss die prognostizierte PV-Leistung
den Verbrauch mindestens 30 Minuten lang decken. Ohne passende Prognose
oder gültige Messwerte wartet die Automatik.

- Mit **Mindestlademenge** legst du fest, wie viel mindestens geladen werden
  soll. Bei 0 kWh zählt nur der errechnete Bedarf.
- Der **SOC-Puffer** legt fest, wie viel Ladung beim PV-Start möglichst
  übrig sein soll. Er ersetzt hier zusammen mit der Bedarfsrechnung die Startschwelle.
- Geplant wird ein zusammenhängender Abschnitt im günstigsten Tarif.
  Fehlt vor dem PV-Start ein passendes Fenster, wird keine teurere Zeit gewählt.

Unter **Ohne Netzladung bis** siehst du, wie lange der Speicher laut aktueller
Verbrauchsprognose reicht. **Solarstrom ab** gibt an, wann der erwartete
Solarertrag den Verbrauch deckt. Reicht die geplante Ladung nicht aus,
zeigt die Karte die erwartete Lücke.

</details>

### Dynamisch laden

Für eine feste Preisgrenze genügt der aktuelle Preis. Die beiden anderen
preisabhängigen Ladeweisen brauchen eine Vorschau. Begrenze dort die
**maximale Ladezeit je 24 Stunden**. Auch die günstigsten Stunden können
teuer sein. Bei preisabhängigen Ladeweisen gilt das Netzladeziel zugleich
als globale Ladegrenze für Solarstrom.

Für **Bedarfsgerecht laden** kannst du unter **Tarif → Preise & Zeiten** den
erwarteten Solarertrag **für morgen** angeben. Die Automatik zieht den
nutzbaren Anteil vom Ladebedarf ab. Fehlen wichtige Speicherwerte, nutzt sie
die eingestellte Anzahl der günstigsten Stunden.

Mit **Speicher bei günstigem Strom schonen bis** kannst du die Entladung bei
niedrigen Preisen pausieren. Währenddessen versorgt das Netz den Haushalt.
[Dynamischer Ladeplan mit nächstem Start und angerechneter PV-Energie](docs/images/vue-stromtarif-prognose-desktop-light-de.png)

[Beispiel für die dynamischen Ladeeinstellungen](docs/images/vue-stromtarif-ladehilfe-desktop-light-de.png)

### Netzdienliches Laden

Unter **Laden → Ladepause** kannst du morgens Platz für die PV-Mittagsspitze
lassen. Die Karte zeigt die gespeicherte Zeitspanne und den aktuellen Status.
**Jetzt aktiv** bedeutet, dass die Pause tatsächlich läuft.

1. Öffne **Pausenregel → Bearbeiten**. Stelle zum Beispiel 08:00 bis 13:00 Uhr
   ein und übernimm Start und Ende gemeinsam.
2. Wähle unter **Aktive Monate → Ändern** zum Beispiel Mai bis August.
   Jede Änderung gilt sofort.
3. Schalte die **Automatik** in der Karte **Ladepause** ein.

Soll die Pause nur an sonnigen Tagen gelten, wähle unter **Prognosequelle**
einen Sensor für den **heute noch erwarteten Ertrag**. Unter
**Pausenregel → Bearbeiten** setzt du die **Mindest PV-Prognose**
in kWh. Mit einer Mindestprognose von 8 kWh greift die Pause erst ab 8 kWh.
Fehlt die Prognose, darf der Speicher früher laden. Mit 0 kWh entfällt die
Prognoseprüfung. Eine wirksame Ladepause hat Vorrang vor der Preisoptimierung.

Netzladung und Ladepause dürfen sich in denselben Monaten nicht überschneiden.
Bei einer Überschneidung lehnt Home Assistant die Monatsauswahl ab. Übernimmst du
ein überlappendes Zeitfenster im Dashboard, werden beide Uhrzeiten geleert.
Gleiche Start- und Endzeiten schalten das Fenster aus.

[Zeitfenster, Prognose und Monate im Dashboard](docs/images/vue-netzdienliches-laden-desktop-light-de.png)

## Bilanz

Die **Netto-Ersparnis** ergibt sich aus den vermiedenen Netzbezugskosten
abzüglich Netzladekosten und entgangener Einspeisevergütung. Das Ergebnis
kann negativ sein. Grundgebühren, Finanzierung und Wartung sind nicht enthalten.

- Bei **Deaktiviert** richtest du unter **Konfigurieren → Wirtschaftlichkeit**
  die Berechnung ein. Prüfe dabei Strompreis und Einspeisevergütung.
- Die Karte startet mit **Heute**. Wähle **Woche**, **Monat** oder **Jahr**,
  um die Ersparnis seit Beginn des jeweiligen Kalenderzeitraums zu sehen.
  Der Betrag und die Datumsangabe wechseln gemeinsam. Fehlen Aufzeichnungen
  in der Langzeitstatistik von Home Assistant, bleibt der Wert unbekannt.
- Wähle **Zeitraum**, gib **Von** und **Bis** ein und klicke auf
  **Zeitraum anzeigen**. Beide Tage zählen mit. Die Balken zeigen
  abgeschlossene Intervalle. Die Summe kann bereits neuere Werte enthalten.
- Für die **Amortisation** trägst du unter **Konfigurieren → Wirtschaftlichkeit**
  die Investitionskosten ein. Ein bereits erwirtschafteter Ertrag zählt zur
  Amortisation und bleibt außerhalb der Kalenderwerte.

[Netto-Ersparnis für heute mit Zeitraumwahl und Amortisationsfortschritt](docs/images/vue-ersparnis-desktop-light-de.png)

### Energy-Dashboard

Öffne **Einstellungen → Dashboards → Energie** und ordne die Sensoren zu.

| Bereich | Sensoren |
| --- | --- |
| Batteriesysteme | Geladene Energie (gesamt) und Entladene Energie (gesamt) |
| Stromnetz | Netzbezug gesamt und Netzeinspeisung gesamt |

Die Netzzähler erfassen den ganzen Hausanschluss. Bei Messlücken über vier
Sekunden pausiert die Zählung. Fehlende Zeiträume werden nicht nachberechnet.

## Aktionen für Automationen

Unter **Entwicklertools → Aktionen** wählst du das SAX-Power-Gerät.

| Aktion | Zweck |
| --- | --- |
| `sax_power.set_timed_charge_window` | Start und Ende der Netzladung gemeinsam setzen |
| `sax_power.set_grid_serving_window` | Start und Ende der Ladepause gemeinsam setzen |
| `sax_power.refresh_price_plan` | Ladeplan neu berechnen |
| `sax_power.set_price_charge_enabled` | Preisoptimiertes Laden schalten |
| `sax_power.start_grid_charge` und `sax_power.stop_grid_charge` | Manuelle Netzladung starten, ändern oder beenden |

Die manuelle Netzladung erwartet einen ganzzahligen Sollwert von −32768 bis
−1 W. Sie bleibt bis zum Stoppen angefordert und hat Vorrang vor den
Automatiken. Die globale Ladegrenze gilt weiterhin.

## Diagnose und Fehlersuche

| Problem | Was du prüfen kannst |
| --- | --- |
| Nach dem Update erscheint das alte Dashboard | Öffne **Einstellungen → System → Reparaturen**, folge dem SAX-Hinweis und lade die Seite vollständig neu. |
| Der Speicher antwortet nicht | Prüfe IP-Adresse, Port, Slave-IDs und Firmware. Verwende möglichst LAN und nur einen Modbus-Client. |
| Die App zeigt Bezug, das Dashboard Einspeisung | Prüfe bei eindeutigem Netzbezug unter **Neu konfigurieren** die Option **Positiver Zählerwert bedeutet Netzbezug**. Bereits gezählte Energie bleibt erhalten. |
| Netzladung startet nicht | Prüfe Automatik, Tarif, Monate, Startschwelle, Ladeziel und den Status unter **Laden**. |
| Die Ladepause hat kein Zeitfenster mehr | Stelle die Zeiten auf der Geräteseite über die Zeit-Entitäten neu ein. Achte auf [Überschneidungen](#netzdienliches-laden). |
| Preisdaten fehlen | Prüfe den Preis-Sensor, die Einheit und ob die Vorschau den aktuellen Zeitpunkt umfasst. |
| Eine Prognose fehlt | Die Ladepause benötigt den Rest des heutigen Tages, die dynamische Bedarfsplanung den morgigen Ertrag und die PV-Start-Planung eine Zeitreihe. |
| Die PV-Leistung bleibt bei 0 W | Der Hersteller unterstützt den Messwert vollständig mit dem ADW200. |
| Hinter Ladezyklen steht „Errechnet“ | Wenn der Gerätezähler fehlt, teilt die Übersicht die geladene Gesamtenergie durch die Speicherkapazität. |

**Ein Bilanzneustart löscht bisherige Ergebnisse.** Die Aktion `sax_power.restart_economics_accounting`
setzt nach Bestätigung die Geldsummen und Tagesbilanzen zurück. Die
Energiezähler bleiben erhalten. Frühere Preise werden nicht nachberechnet.

Für ein [GitHub-Issue](https://github.com/dr-dimitri/sax-ha/issues) helfen
Home-Assistant-Version, Speicher-Firmware und die Diagnosedatei aus
**Einstellungen → Geräte & Dienste → SAX Power Home → Diagnose herunterladen**.

[Technische Dokumentation](DEVELOPMENT.md) · [Anforderungen](anforderung.yaml) ·
[Prüfübersicht](docs/vue-dashboard-parity.md)
