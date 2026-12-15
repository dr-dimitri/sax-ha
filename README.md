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
| **Laden** | [Netzladung einrichten](#ladefunktionen), [Verbrauch auswerten](#verbrauchsprognose) und [Ladepause festlegen](#netzdienliches-laden) |
| **Tarif** | [Preise hinterlegen](#stromtarif) und [Angebote vergleichen](#tarifvergleich) |
| **Bilanz** | [Ersparnis und Amortisation](#bilanz) für verschiedene Zeiträume ansehen |

Auf **Laden**, **Verbrauchsprognose**, **Ladepause**, **Tarif** und **Bilanz** siehst du zuerst den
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

Unter **Laden** kannst du verschiedene Ladearten ausprobieren. Erst mit
**Regel übernehmen** speicherst du den Entwurf einschließlich der Monate.
Bei der **Ladepause** gilt die Monatsauswahl sofort.

Deine bisherigen Direktlinks funktionieren weiter. Alle
[Desktop- und Smartphone-Bilder](docs/vue-dashboard-parity.md#dashboard-screenshots)
zeigen Beispieldaten.

### Ladegrenze

Öffne **Übersicht → Ladegrenze**, gib den gewünschten Wert ein und wähle
**Übernehmen**. SOC steht für den Ladezustand des Speichers.

- **Max SOC** begrenzt die Ladung aus Netz und Photovoltaik (PV).
  Im Regeleditor heißt derselbe Wert **Gesamtgrenze** oder **Netz und Solar**.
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

<details>
<summary>So sehen die Einstellungen für beide Tarifarten aus</summary>

![Zeitvariabler Tarif mit Standardpreis und abweichenden Zeitfenstern](docs/images/vue-stromtarif-desktop-light-de.png)

![Dynamischer Tarif mit Preisquelle und Einheit](docs/images/vue-stromtarif-dynamisch-desktop-light-de.png)

</details>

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

![Tarifvergleich für 3.600 kWh Jahresverbrauch mit Kostenverlauf und Bonus im ersten Jahr](docs/images/vue-tarifvergleich-desktop-light-de.png)

## Ladefunktionen

### Eine Laderegel einrichten

1. Richte deinen [Stromtarif](#stromtarif) ein und öffne **Laden → Laderegeln → Bearbeiten**.
2. Wähle unter **Wann laden?** eine Karte. Zu jeder Ladeart erscheinen die
   passenden Eingaben. Du kannst die Auswahl wechseln und die Vorschau vergleichen.
3. Stelle die Ladegrenzen ein. Prüfe die möglichen Ladezeiten und wie viel
   Platz für Solarstrom bleibt. Passe bei Bedarf die [aktiven Monate](#monate-und-speicherverluste) an.
4. Schalte **Netzautomatik** ein und wähle **Regel übernehmen**.
   **Abbrechen** verwirft den gesamten Entwurf.

**Beispiel für zwei günstige Zeitfenster**

Mit **Alle Niedrigtarife** kommen bei einem Standardpreis von 32 ct/kWh
die Zeiten 00:00–06:00 und 18:00–22:00 Uhr infrage. Der Speicher steht bei
63,5 %. Aus dem Netz darf er bis 80 % laden. Die gelb schraffierten
20 Prozentpunkte bis 100 % bleiben für Solarstrom frei.

![Regeleditor mit zwei möglichen Ladezeiten, 80 % Netzladeziel, 100 % Gesamtgrenze und eingeschalteter Netzautomatik im Entwurf](docs/images/vue-stromtarif-ladearten-desktop-light-de.png)

Oben steht noch **Gespeichert · Automatik aus**. Dort siehst du während
der Bearbeitung die bisherige Regel. Schlägt das Speichern fehl, bleibt
dein Entwurf zum Korrigieren erhalten. Für das gemeinsame Speichern der Ladeart mit
weiteren Einstellungen sowie für Quellen, Netzautomatik, Monate und
Wirkungsgrad brauchst du Administratorrechte.

Willst du die gespeicherte Regel nur aus- oder einschalten, nutze direkt
den Schalter **Automatik** in der Karte **Netzladung**. Die Vorschau zeigt
mögliche Ladezeiten. Den tatsächlichen Plan und den aktuellen Status
siehst du nach dem Speichern unter **Laden**.

[Regeleditor auf dem Smartphone ansehen](docs/images/vue-stromtarif-ladearten-mobile-dark-en.png)

### Welche Ladeweise passt zu mir?

| Dein Ziel | Wähle im Editor | Tarif |
| --- | --- | --- |
| Erst unter einem bestimmten Ladestand laden | [Festes Ziel](#zeitvariabel-laden) | Zeitvariabel |
| Jedes Fenster unter dem Standardpreis nutzen | [Alle Niedrigtarife](#eine-laderegel-einrichten) | Zeitvariabel |
| Den Verbrauch bis zur nächsten Solarproduktion decken | [Bis zum Solarstrom](#bis-zum-solarstrom) | Zeitvariabel |
| Täglich zur selben Zeit beginnen | [Feste Startzeit](#feste-startzeit) | Beide |
| Einen Höchstpreis einhalten | [Preisgrenze](#dynamisch-laden) | Dynamisch |
| Die günstigsten Stunden innerhalb von 24 Stunden nutzen | [Günstigste Stunden](#dynamisch-laden) | Dynamisch |
| Die Ladedauer an Ladestand, Verbrauch und PV-Ertrag anpassen | [Nach Bedarf](#nach-bedarf) | Dynamisch |

### Zeitvariabel laden

Bei **Festes Ziel** zählt nur der günstigste Tagespreis. Im Beispiel gilt
er von 00:00 bis 06:00 Uhr. Mit **Ladestart unter** 40 % wartet der
Speicher bei aktuell 63,5 %. Fällt der Ladestand in diesem Fenster unter
40 %, lädt er bis zum **Netzladeziel** von 70 % oder bis 06:00 Uhr.
Solarstrom kann anschließend die übrigen 20 Prozentpunkte bis zur
**Gesamtgrenze** von 90 % füllen.

![Festes Ziel mit 40 % Startschwelle, 70 % Netzladeziel und 90 % Gesamtgrenze](docs/images/vue-laderegel-fest-desktop-light-de.png)

Nach der Netzladung bleibt die Entladung bis zum Fensterende gesperrt.
Ohne Preisunterschiede gilt der ganze Tag als günstig. Bei **Alle
Niedrigtarife** entfällt die Startschwelle. Die Ladung kann in jedem
Fenster unter dem Standardpreis beginnen, solange das Netzladeziel noch
nicht erreicht ist.

### Feste Startzeit

Wähle **Feste Startzeit**, trage zum Beispiel **02:30** ein und setze das
Netzladeziel auf 75 %. In den aktiven Monaten beginnt die Netzladung
täglich ab dieser Uhrzeit, wenn der Ladestand unter 75 % liegt.
Es gilt die Ortszeit von Home Assistant. Ist das Ziel erreicht, wartet die
Automatik bis zum nächsten täglichen Start. PV-Überschuss hat Vorrang.

<details>
<summary>Beispiel mit Start um 02:30 Uhr und 90 % Gesamtgrenze</summary>

![Feste Startzeit für beide Tarifarten ohne Startschwelle, mit 75 % Netzladeziel und 90 % Gesamtgrenze](docs/images/vue-laderegel-startzeit-desktop-light-de.png)

</details>

### Monate und Speicherverluste

Öffne **Monate & Wirkungsgrad** beim zeitvariablen Tarif oder **Aktive
Monate** bei einer dynamischen Regel mit fester Startzeit. Wähle
**Ganzjährig**, **Okt–Mär** oder **Apr–Sep**. Einzelne Monate kannst du
anschließend anpassen. Ist kein Monat aktiv, bleibt die Netzladung das
ganze Jahr aus. Die Auswahl gilt mit **Regel übernehmen**.

Beim zeitvariablen Tarif kannst du zusätzlich **Speicherwirkungsgrad
berücksichtigen** einschalten. Bei 22 ct/kWh und 88 % Wirkungsgrad kostet
die nutzbare Kilowattstunde 25 ct. Mit **Nur wenn rentabel** darf die
Automatik nur laden, wenn dieser Wert unter dem Standardpreis liegt.
Nach dem Speichern siehst du den aktiven Wirkungsgrad und den Hinweis
**Nur wenn rentabel** direkt in der Karte **Laderegeln**.

![Aktive Wintermonate von Oktober bis März mit 88 % Speicherwirkungsgrad und Rentabilitätsprüfung](docs/images/vue-laderegel-monate-desktop-light-de.png)

### Bis zum Solarstrom

Wähle **Bis zum Solarstrom** und unter **PV-Prognose für den Solarstart**
eine Leistungsprognose aus `pv_forecast`. Standardmäßig schätzt die Planung
den Bedarf aus dem Verbrauch der letzten 1 bis 15 Minuten. Optional kannst
du ein [saisonales Verbrauchsprofil](#verbrauchsprognose) verwenden.
Der Solarstart ist der Beginn der ersten beiden aufeinanderfolgenden
Viertelstunden, in denen die erwartete PV-Leistung den jeweiligen Bedarf
deckt. Ohne passende PV-Prognose oder aktuelle Messwerte wartet die Automatik.

- **Maximales Netzladeziel** begrenzt die errechnete Ladung.
- **Mindestlademenge** erlaubt 0 kWh für den reinen Bedarf oder mindestens 0,5 kWh.
- Der **SOC-Puffer** legt fest, wie viel Ladung beim PV-Start möglichst übrig sein soll.

<details>
<summary>Beispiel mit PV-Quelle, 1 kWh Mindestlademenge und 10 % Puffer</summary>

![PV-Prognose für den Solarstart, maximales Netzladeziel von 80 %, 95 % Gesamtgrenze und SOC-Puffer](docs/images/vue-laderegel-solar-desktop-light-de.png)

</details>

**So liest du den gespeicherten Plan**

Im Beispiel ist die Ladung von 01:00 bis 02:00 Uhr geplant. **Ohne
Netzladung bis** schätzt die Reichweite des Speichers, **Solarstrom ab**
den Zeitpunkt, ab dem die Sonne den Verbrauch deckt. Die Automatik plant
einen zusammenhängenden Abschnitt im günstigsten Tarif. Fehlt vor dem
PV-Start ein passendes Fenster, wird keine teurere Zeit gewählt. Reicht die
Ladung nicht aus, zeigt die Karte die erwartete Lücke. **Ladung läuft**
erscheint erst, wenn der Speicher tatsächlich lädt.

![Plan von 01:00 bis 02:00 Uhr mit Reichweite, Solarstart und Zugang zur Verbrauchsprognose unter den Laderegeln](docs/images/vue-laden-desktop-light-de.png)

### Verbrauchsprognose

Öffne **Laden → Verbrauchsprognose**. Beide Schalter sind anfangs aus.

1. Mit **Verbrauch aufzeichnen** sammelt Home Assistant pro Speicher
   Viertelstundenwerte. Das funktioniert auch bei geschlossenem Dashboard
   und ausgeschalteter Netzladeautomatik.
2. Unter **Vergleichstage** siehst du für die nächste Viertelstunde, welche
   Tage passen und warum andere ausscheiden. Unter **Prognosegüte** kannst
   du die saisonale Schätzung mit der Kurzzeitschätzung vergleichen.
3. Aktiviere **Für Ladeplanung verwenden**, wenn neue Pläne bei **Bis zum
   Solarstrom** das Profil nutzen sollen. Fehlen passende Daten für den
   benötigten Zeitraum, bleibt es bei der Kurzzeitschätzung. Bereits
   bestätigte Ladevorgänge behalten ihre Grenzen.

**Welche Tage zählen?** Für den 15. November um 06:30 Uhr zählen nur
Viertelstunden ab 06:30 Uhr im Umkreis von 21 Kalendertagen um den
15. November, auch aus Vorjahren. Septemberwerte bleiben außen vor.
Montag bis Freitag und Wochenenden werden getrennt ausgewertet. Für jede
Viertelstunde braucht es mindestens drei passende Tage mit je mindestens
12 Minuten Messzeit. Der Median begrenzt den Einfluss einzelner Spitzen.
Bei 600 W ergibt sich für 15 Minuten ein Bedarf von 0,15 kWh.

![Verbrauchsprognose mit 2,49 kWh Bedarf bis 07:15 Uhr, sechs Vergleichstagen, Messlücke und gestrichelter Prognose](docs/images/vue-verbrauchsprognose-desktop-light-de.png)

Der Speicher erfasst den **Restbedarf nach direktem Solarverbrauch**. Bei
leerem Speicher zählt der um die Batterieladung bereinigte Netzbezug.
Unklare Zeiten, etwa während einer Entladesperre, bleiben als Lücken
sichtbar. Echte Nullwerte zählen mit.

Wähle eine Nacht, 7 oder 30 Nächte oder einen eigenen **Zeitraum**. Eine
Nacht reicht von 12 Uhr am Vortag bis 12 Uhr am gewählten Datum in der
Zeitzone von Home Assistant. Die Auswahl ändert den Ladeplan nicht.
Die Abweichung ist die Prognose abzüglich des Messwerts für dieselbe
Messzeit. Ein positiver Wert bedeutet eine Überschätzung. Die Prognosegüte
vergleicht beide Verfahren nur dort, wo vor Beginn der Viertelstunde
beide Schätzungen vorlagen und danach Messwerte erfasst wurden.

- **Als PDF exportieren** öffnet die Druckansicht. Wähle im Druckdialog
  „Als PDF sichern“. Öffne vorher **Werte als Tabelle**, um sie mit auszudrucken.
- **CSV herunterladen** liefert je Viertelstunde Zeiten mit UTC-Versatz,
  Prognosen, Messwert, Abweichung, gültige Minuten, Quelle und Datenqualität.
  Beide Exporte entstehen lokal für den gewählten Zeitraum.

Schaltest du **Verbrauch aufzeichnen** aus, endet auch die Nutzung für neue
Pläne. Die Daten bleiben bis zu 24 Monate lokal einsehbar und exportierbar.
Pausen werden nicht nachgetragen. **Historie löschen** entfernt nach
Bestätigung alle Messwerte und gespeicherten Schätzungen dieses Speichers.
Die Schalter bleiben dabei unverändert.

### Dynamisch laden

Bei **Preisgrenze** genügt der aktuelle Strompreis. Im Beispiel darf der
Speicher bis 16,5 ct/kWh aus dem Netz laden. **Netz und Solar** setzt
eine gemeinsame Grenze für beide Energiequellen, hier 80 %.

Unter **Weitere Einstellungen → Speicher bei günstigem Strom schonen bis**
kannst du die Entladung bei niedrigen Preisen pausieren. Währenddessen
versorgt das Netz den Haushalt.

![Dynamische Regel mit Preisgrenze von 16,5 ct/kWh, gemeinsamer Ladegrenze von 80 % und Schonung bis 20 ct/kWh](docs/images/vue-stromtarif-ladehilfe-desktop-light-de.png)

Für **Günstigste Stunden** und **Nach Bedarf** brauchst du eine
Preisvorschau. Begrenze die **Maximale Ladezeit je 24 Stunden**.
Auch die günstigsten Stunden können teuer sein. Eine feste Preisobergrenze
gibt es bei diesen beiden Ladearten nicht.

Mit **Keine automatische Ladung** bleibt die automatische Netzladung auch
bei eingeschalteter Netzautomatik aus.

### Nach Bedarf

Unter **Weitere Einstellungen** kannst du für **Nach Bedarf** den
**PV-Ertrag morgen** in kWh oder Wh auswählen. Die Automatik zieht den
anrechenbaren Anteil vom Ladebedarf ab. Bei 12,4 kWh Prognose und 70 %
sind das rund 8,7 kWh. Fehlen wichtige Speicherwerte, nutzt sie die
eingestellte Anzahl der günstigsten Stunden.

![Entwurf für die bedarfsgerechte Netzladung mit höchstens fünf Stunden und 70 % anrechenbarem PV-Ertrag](docs/images/vue-laderegel-bedarf-desktop-light-de.png)

<details>
<summary>Gespeicherten dynamischen Ladeplan mit angerechneter PV-Energie ansehen</summary>

![Dynamischer Ladeplan mit nächstem Start und 8,7 kWh angerechneter PV-Energie](docs/images/vue-stromtarif-prognose-desktop-light-de.png)

</details>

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
Prognoseprüfung. Eine wirksame Ladepause hat Vorrang vor der
Tarifsteuerung und der festen Startzeit.

Nutzt du noch ein manuelles Ladefenster mit Start **und**
Ende, dürfen sich Fenster und Pause in denselben Monaten nicht überschneiden.
Home Assistant lehnt dann eine Änderung der Monate ab. Übernimmst du ein
überlappendes Pausenfenster, werden beide Uhrzeiten geleert. Gleiche Start-
und Endzeiten schalten das Fenster aus.

![Ladepause mit Zeitfenster, Prognose und aktiven Monaten](docs/images/vue-netzdienliches-laden-desktop-light-de.png)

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

![Netto-Ersparnis für heute mit Zeitraumwahl und Amortisationsfortschritt](docs/images/vue-ersparnis-desktop-light-de.png)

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
