# SAX Power Home für Home Assistant

**22 Uhr, der Speicher ist halb voll. Reicht das bis zum nächsten Solarstrom?**

Verbinde deinen **SAX Power Home oder Home Plus** mit Home Assistant.
Das Dashboard zeigt dir die geschätzte Reichweite und deine Netto-Ersparnis in Euro.
Auf Wunsch plant die Integration anhand von Verbrauch, Tarif und Solarprognose,
wann und wie viel Strom dein Speicher aus dem Netz nachlädt.

Die Verbindung läuft **lokal über Modbus TCP**. Du richtest alles über die
Oberfläche ein, ohne Cloud-Konto und ohne YAML.

**[Mit HACS starten](#installation)** · [Einrichtung](#einrichtung) ·
[Dashboard](#dashboard) · [PV-Prognose](#pv-prognose) · [Stromtarif](#stromtarif) · [Laden](#ladefunktionen) ·
[Ladepause](#netzdienliches-laden) · [Bilanz](#bilanz) ·
[Automationen](#aktionen-für-automationen) · [Hilfe](#diagnose-und-fehlersuche)

![Der halb volle Speicher liefert 530 W. Bis 07:00 Uhr werden voraussichtlich 4,77 kWh benötigt.](docs/images/vue-abend-glas-desktop-light-de.png)

*Alle Screenshots zeigen das mitgelieferte Dashboard mit ausschließlich
synthetischen Daten.*

## Eine Nacht mit SAX Power

Im Beispiel sind von 5,3 kWh noch **2,65 kWh** verfügbar. Zwischen
Mitternacht und 6 Uhr kostet die Kilowattstunde 18 Cent, danach 32 Cent.
Ab 7 Uhr deckt die Solaranlage laut Prognose den Bedarf des Hauses.

**Bei durchschnittlich 530 W** braucht das Haus in diesen neun Stunden
**4,77 kWh**. Der Vorrat reicht bis 3 Uhr. Mit der Regel
[Bis zum Solarstrom](#bis-zum-solarstrom) plant die Automatik zunächst
von **02:50 bis 03:45 Uhr** eine Netzladung von **1,63 kWh** zum günstigen Tarif.

Bis zum Ladestart ist der Speicher fast leer. Der erste Plan rechnet mit
**32,4 % Ladestand** am Ladeende. Während der Ladung versorgt das Netz
auch das Haus.

![Ladeplan mit 1,63 kWh Netzladung, 32,4 % Ladeziel und erwartetem Solarstart um 07:00 Uhr](docs/images/vue-laden-desktop-light-de.png)

**Was ändert die Entladesperre?** Sobald zwei Messungen die Netzladung
bestätigen, versorgt das Netz das Haus bis 06:00 Uhr. Der Speicher muss
dann nur die Stunde bis 07:00 Uhr überbrücken. Dafür braucht das Haus
0,53 kWh. Mit der eingestellten Mindestlademenge von **1,00 kWh** und ohne
zusätzlichen SOC-Puffer sinkt das Ladeziel auf **20,5 %**. Die Netzladung
endet voraussichtlich schon um **03:25 Uhr**. So bleibt mehr Platz für
Solarstrom.

**Und bei halbem Verbrauch?** Mit 265 W reichen die 2,65 kWh bis 8 Uhr.
Die Automatik lässt das günstige Zeitfenster aus.

<details>
<summary>Den zweiten Ladeplan mit „Keine Ladung nötig“ ansehen</summary>

![Bei 265 W reicht die Ladung eine Stunde über den erwarteten Solarstart hinaus. Die Automatik bleibt eingeschaltet.](docs/images/vue-laden-ohne-netzladung-desktop-light-de.png)

</details>

Du kannst auch mit ausgeschalteter Netzladung starten. Beobachte den
[Stromfluss](#dashboard), vergleiche [Tarifangebote](#tarifvergleich) oder
prüfe in der [Bilanz](#bilanz), wie viel dir der Speicher im Alltag bringt.

## Installation

<img src="custom_components/sax_power/brand/logo.png" align="right" alt="SAX Power Home" width="88">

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
3. Öffne **Erweiterte Verbindungseinstellungen** nur, wenn du andere
   Verbindungswerte brauchst. Home Assistant prüft die Verbindung. Bestätige
   die Zusammenfassung mit Firmware, Seriennummer und SunSpec-Status.
4. Öffne **SAX Power** in der Seitenleiste. Bei einem neuen Speicher führt
   der Assistent Administratoren durch Energieflüsse, Stromtarif, Netzladung
   und PV-Prognosen. Änderungen gelten jeweils nach dem Übernehmen.
   Du kannst Schritte überspringen oder den Assistenten schließen.
   Die automatische Netzladung ist anfangs ausgeschaltet.

Als Administrator kannst du den **Einrichtungsassistenten** auch später
öffnen. Du findest ihn am Ende der **Übersicht** unter den Gerätedetails.

![Erster Schritt im SAX-Dashboard mit der Auswahl für PV und Wallboxen](docs/images/vue-einrichtung-desktop-light-de.png)

<details>
<summary>Verbindungswerte prüfen oder nachträglich ändern</summary>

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

</details>

## Dashboard

**Wohin fließt der Solarstrom gerade?** Im Beispiel liefern zwei
Wechselrichter zusammen **5,48 kW**. Davon gehen 1,84 kW ins Haus,
1,82 kW in den Speicher und 1,40 kW zur Wallbox. Die übrigen 420 W
fließen ins Netz.

![Links zeigt die Übersicht 1,82 kW Ladeleistung. Die Pfeile zeigen, wohin der Solarstrom fließt.](docs/images/vue-allgemein-desktop-light-de.png)

**Was macht der Speicher gerade?** Links unter dem Ladezustand siehst du
**Lädt mit** oder **Entlädt mit** und die aktuelle Leistung. Wenn der Speicher
weder lädt noch entlädt, steht dort **Ruhezustand**.

**Wie viel Strom brauchen wir noch bis zum Morgen?** Die Kachel
**Verbrauchsprognose** zeigt den erwarteten Bedarf bis zu dem Zeitpunkt,
an dem die PV-Anlage wieder genug Strom liefert. [Im Beispiel sind es
2,49 kWh bis 07:15 Uhr](docs/images/vue-verbrauchsbedarf-desktop-light-de.png).
Fehlt eine Schätzung, steht dort ein Strich. Tippe auf die Kachel, um die
[Verbrauchsprognose](#verbrauchsprognose) zu öffnen.

| Deine Frage | Hier geht es weiter |
| --- | --- |
| Wie binde ich Wechselrichter und Wallboxen ein? | **Übersicht** → [Energieflüsse](#energieflüsse) |
| Wie voll darf der Speicher werden? | **Übersicht** → [Ladegrenze](#ladegrenze) |
| Wann soll der Speicher aus dem Netz laden? | **Laden** → [Laderegel auswählen](#welche-ladeweise-passt-zu-mir) |
| Wie viel Strom braucht das Haus nachts? | **Übersicht** → [Verbrauchsprognose](#verbrauchsprognose) |
| Wie halte ich Platz für die Mittagssonne frei? | **Laden** → [Ladepause](#netzdienliches-laden) |
| Wie viel Solarstrom kann ich heute und morgen erwarten? | [PV-Prognose](#pv-prognose) |
| Welche Stunden sind günstig? | **Tarif** → [Preisverlauf](#stromtarif) |
| Welches Angebot passt zu meinem Verbrauch? | **Tarif** → [Tarifvergleich](#tarifvergleich) |
| Was hat der Speicher diesen Monat gebracht? | **Bilanz** → [Ersparnis und Amortisation](#bilanz) |

### Auf dem Smartphone

Tippe auf **Strompreis**, **Verbrauchsprognose** oder **Bilanz heute**,
um direkt zur passenden Ansicht zu springen. Auf dem Smartphone stehen die
drei Kacheln unter der Speicherkarte, auf breiten Bildschirmen rechts daneben.
Hier siehst du die englische Oberfläche im dunklen Design.

<p align="center">
  <a href="docs/images/vue-abend-glas-mobile-dark-en.png"><img src="docs/images/vue-abend-glas-mobile-dark-en.png" alt="Mobile Übersicht mit 50 % Ladestand und 530 W Entladeleistung" width="173"></a>
  <a href="docs/images/vue-ladepause-aktiv-mobile-dark-en.png"><img src="docs/images/vue-ladepause-aktiv-mobile-dark-en.png" alt="Aktive Ladepause von 08:00 bis 13:00 Uhr auf dem Smartphone" width="241"></a>
  <a href="docs/images/vue-stromtarif-dynamisch-mobile-dark-en.png"><img src="docs/images/vue-stromtarif-dynamisch-mobile-dark-en.png" alt="Dynamischer Tarif mit 20 ct/kWh und Zugang zum Preisverlauf auf dem Smartphone" width="222"></a>
</p>

[Alle Ansichten für Desktop und Smartphone ansehen](docs/vue-dashboard-parity.md#dashboard-screenshots)

### Energieflüsse

Als Administrator findest du die Karte **Energieflüsse** in der **Übersicht**
direkt über den Gerätedetails. Mit **Bearbeiten** wählst du die
Leistungssensoren aus Home Assistant. Sie müssen die
momentane Leistung in W, kW oder MW liefern. Energiezähler und Prognosen
in kWh sind dafür ungeeignet.

1. Wähle unter **PV-Produktion** entweder **Wechselrichter** und füge pro
   Wechselrichter die AC-Leistung hinzu, oder wähle **PV-Smartmeter** und
   gib einen Sensor für die gesamte Erzeugung an. Der Netzzähler ist bereits
   über SAX erfasst.
2. Füge unter **Wallboxen** je Gerät einen Sensor hinzu. Prüfe während des
   Ladens, ob der Sensor einen positiven oder negativen Wert liefert, und
   stelle das **Vorzeichen beim Laden** entsprechend ein.
3. Aktiviere **Bidirektional** nur für Geräte, die Strom aus dem Fahrzeug
   zurückliefern können. Wähle **Übernehmen**.

![Zwei Wechselrichter und eine bidirektionale Wallbox in der Karte Energieflüsse](docs/images/vue-messquellen-desktop-light-de.png)

Die Übersicht zeigt nur eingerichtete Zusatzgeräte. Sobald du die erste
PV-Messung oder Wallbox speicherst, erweitert sich die Grafik. Bei gleicher
Fensterbreite bleiben Speicher und Symbole an ihrem Platz, auch wenn sich
die Leistung ändert oder Messwerte fehlen.

Bei mehreren Wallboxen siehst du die Nettoleistung. Lädt ein Auto mit
1,1 kW und liefert ein anderes 3,6 kW zurück, stehen zusammen **2,5 kW**
aus den Fahrzeugen zur Verfügung.
Die Einstellungen ändern nur die Anzeige. SAX steuert die Wallboxen nicht.

**Pfeile und Punkte** zeigen die Richtung. Gelb steht für Solarstrom,
Blau für Netzbezug, Grün für den Speicher und Violett für die Rückspeisung
aus einem Fahrzeug. So erkennst du etwa, ob der Speicher aus der PV-Anlage
oder dem Netz lädt. Bei mehreren gleichzeitigen Quellen und Abnehmern ist
die Verteilung eine gekennzeichnete Schätzung. Die Messwerte bestimmen die
Summen, den genauen Weg des Stroms kann man daraus nicht ablesen.

Der **Hausverbrauch** umfasst alle Verbraucher außerhalb der erfassten
Wallboxen. Ohne PV-Anlage genügen die Werte des Speichers und des Netzes.
Hast du eine PV-Anlage ohne passenden Sensor, wähle **PV ohne
Leistungsmessung**. Dann bleibt der Hausverbrauch offen. Fehlt eine
benötigte Messung, zeigt die Übersicht weiterhin die bekannten Werte.

**Was passiert, wenn die Leistungen nicht zusammenpassen?** Die Übersicht
verwendet die Netz- und Speicherwerte des SAX als feste Referenz. Fehlen in
der Rechnung **100 W oder weniger**, bleiben alle Messwerte und die
berechenbaren Energieflüsse sichtbar. Der Hausverbrauch steht dann bei 0 W.

Fehlen mehr als 100 W, zeigt die Übersicht einen Hinweis. Kann nur ein
einzelner Sensor die Abweichung erklären, blendet sie seinen Wert aus.
Bei mehreren möglichen Ursachen bleiben alle Messwerte sichtbar. Das gilt
zum Beispiel, wenn der PV-Sensor zu wenig Erzeugung oder die Wallbox zu
viel Verbrauch melden könnte. Dann siehst du **Ursache unklar**.

Ein grauer Pfeil mit **?** zeigt, welcher Anteil der Speicherladung oder
Einspeisung keiner Quelle zugeordnet werden kann. **Haus + Auto** zeigt
den gemeinsamen Verbrauch, wenn sich die ausgeblendete Wallbox nicht
getrennt beziffern lässt. Ist der Verbrauch unbekannt, steht dort ein Strich.
Sobald die Werte wieder zusammenpassen, verschwindet die Warnung.

| Beispiel | Leistung und Richtung |
| --- | --- |
| [PV lädt den Speicher](docs/images/vue-allgemein-desktop-light-de.png) | Die PV versorgt Haus, Speicher und Auto. 420 W gehen ins Netz. |
| [Netz lädt den Speicher](docs/images/vue-netzladung-desktop-light-de.png) | Von 2,75 kW Netzbezug gehen 1,82 kW in den Speicher und 930 W ins Haus. |
| [Zwei Wallboxen mit Rückspeisung](docs/images/vue-rueckspeisung-desktop-light-de.png) | Nach Verrechnung beider Autos gehen 1,20 kW in den Speicher und 1,30 kW ins Haus. |
| [Speicher versorgt das Haus](docs/images/vue-abend-glas-desktop-light-de.png) | 530 W kommen aus dem Speicher. Der Netzbezug liegt bei 0 W. |

### Speicheranzeige und Gerätedetails

Mit dem **Kreispfeil oben rechts auf der Speicherkarte** wechselst du zwischen
Leuchtring (Standard), Glasgehäuse und Lichtsegmenten. Dein Browser merkt sich
die Auswahl auch nach Updates. Wenn du die Websitedaten löschst oder den
Browser wechselst, startest du wieder mit dem Leuchtring. Den Ladezustand
liest du direkt am Prozentwert ab.

In den **Gerätedetails** findest du Energiezähler, Zellkalibrierung,
Systemdaten und den Speicherschalter. Ein- und Ausschalten musst du bestätigen.

<details>
<summary>Energiezähler und nächsten Kalibrierungstermin ansehen</summary>

![Gerätedetails mit Speicherkapazität, geladener und entladener Energie sowie Zellkalibrierung](docs/images/vue-geraetedetails-desktop-light-de.png)

</details>

### Ladegrenze

Öffne **Übersicht → Ladegrenze**, gib den gewünschten Wert ein und wähle
**Übernehmen**. Sobald Home Assistant die Änderung annimmt, klappt die
Eingabe wieder ein. Bei einem Fehler bleibt sie mit deinem Wert geöffnet.

SOC steht für den Ladezustand des Speichers.

- **Max SOC** begrenzt die Ladung aus Netz und Photovoltaik (PV).
  Im Regeleditor heißt derselbe Wert **Gesamtgrenze** oder **Netz und Solar**.
- Das **Netzladeziel** kann bei zeitgesteuerter Ladung niedriger liegen.
  So bleibt Platz für späteren Solarstrom.
- **Ladestart unter** legt beim festen Ziel fest, wann die Netzladung beginnen darf.

Erreicht der Speicher die globale Grenze, pausieren Laden und Entladen.
Anhaltender Netzbezug kann den Speicher außerhalb des Ladefensters wieder
für den Hausverbrauch freigeben. Eine laufende [Entladesperre nach
Netzladung](#entladesperre-nach-netzladung) bleibt dabei erhalten.

**Warum lädt der Speicher manchmal bis 100 %?** Am dritten Kalendertag nach der
letzten Vollladung kann die Zellkalibrierung die Grenzen vorübergehend auf 100 %
anheben. Sie nutzt die nächste reguläre Lademöglichkeit. Deine Werte bleiben
gespeichert. Termin und Status stehen in den [Gerätedetails](docs/images/vue-geraetedetails-desktop-light-de.png).

## PV-Prognose

**Wie viel Solarstrom kommt heute noch vom Dach?** Im Beispiel erwartet
SAX Power für den ganzen Tag 30,02 kWh. Davon stehen ab 11:30 Uhr noch
22,30 kWh aus. Die höchste Leistung wird zwischen 13 und 14 Uhr erwartet.

![Interne PV-Prognose mit Ertrag heute und morgen, Stundenverlauf und einem Süddach mit 6,4 kWp](docs/images/vue-pv-prognose-desktop-light-de.png)

Im Reiter **PV-Prognose** wählen Administratoren die **Prognosequelle**.
Deine bisherigen Sensoren bleiben nach dem Update aktiv. Erst **Übernehmen**
wechselt die Quelle für alle Ladefunktionen. Beim Zurückwechseln findest du
die zuletzt gespeicherten Dachflächen oder Sensoren wieder.

### Interne Prognose

1. Wähle **Interne Prognose**. Prüfe, ob in Home Assistant der Standort
   deiner Anlage und die richtige Zeitzone hinterlegt sind.
2. Trage für jede Dachfläche einen eigenen Namen, die Modulleistung in kWp,
   Ausrichtung und Neigung ein. Süden entspricht 180°, Westen 270°.
   Bei 10 % Verlusten lässt du den **Systemwirkungsgrad** auf 90 %.
3. Ergänze weitere Ausrichtungen mit **Dachfläche hinzufügen**. Falls
   ein Wechselrichter die Gesamtleistung begrenzt, trage sein **gemeinsames
   AC-Limit** in kW ein. Andernfalls bleibt das Feld leer.
4. Wähle **Übernehmen**. Unter **PV-Leistung** kannst du zwischen **Heute**
   und **Morgen** wechseln und die **Stundenwerte** aufklappen. Die Leistung
   in kW ist ein geschätzter Stundenmittelwert. Die Energie in kWh ergibt
   sich aus der Leistung und der Dauer des jeweiligen Zeitraums.

SAX Power berechnet die Prognose nach dem Modell von
[pv-forecast-ha](https://github.com/dr-dimitri/pv-forecast-ha). Dafür brauchst
du keine zusätzliche Integration. Erst mit aktivierter interner Prognose
übermittelt SAX Power die Koordinaten aus Home Assistant sowie Neigung und
Ausrichtung der Dachflächen an [Open-Meteo](https://open-meteo.com/).
Der Wetterabruf erfolgt beim Aktivieren und danach alle 30 Minuten.
Um Mitternacht ergänzt SAX den neuen Folgetag.
Dachnamen, Verbrauch und Speicherwerte bleiben lokal. Wetterdaten stehen
unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### Externer Sensor

Wähle **Externer Sensor** und belege nur die Felder für die genutzten
Funktionen. Die Auswahl bietet Energiesensoren in Wh, kWh oder MWh.
Ein Messwert der aktuellen Leistung in Watt eignet sich dafür nicht.

| Funktion | Welche Prognose gehört hierher? |
| --- | --- |
| [Ladepause](#netzdienliches-laden) | Der heute noch erwartete Ertrag ab jetzt, ohne bereits erzeugte Energie. |
| [Dynamische Netzladung](#nach-bedarf) | Der gesamte erwartete Ertrag von morgen. Den anrechenbaren Anteil stellst du in der Laderegel ein. |
| [Bis zum Solarstrom](#bis-zum-solarstrom) | Ein Prognosesensor der gewünschten Anlage aus `pv_forecast`. SAX verwendet deren Leistungszeitreihe, um den Solarstart zu bestimmen. |

Ist **Bis zum Solarstrom** aktiv, braucht der Wechsel zu einer externen
Quelle eine passende Anlage. Bei fehlenden Prognosedaten bleibt der
betroffene Wert offen. SAX setzt dafür weder 0 kWh noch einen Wert der
anderen Quelle ein.

<details>
<summary>Auswahl externer Sensoren ansehen</summary>

![Externe Prognosesensoren mit 24,30 kWh Restertrag heute und 12,40 kWh für morgen](docs/images/vue-pv-extern-desktop-light-de.png)

</details>

## Stromtarif

**Jetzt laden oder bis zum Nachmittag warten?** Im dynamischen Beispieltarif
kostet die Kilowattstunde gerade 20 Cent. Zwischen 14 und 15 Uhr fällt der
Preis auf −4 Cent. Tippe unter **Tarif → Preisverlauf** auf eine Stelle der
Kurve oder nutze die Pfeiltasten, um den Preis für diese Stunde abzulesen.
Mit **Morgen** siehst du die Preise des Folgetags, sobald dein Sensor sie liefert.

![Dynamischer Preisverlauf mit 20 ct/kWh am Vormittag und markiertem Tiefpunkt bei −4 ct/kWh von 14 bis 15 Uhr](docs/images/vue-preisverlauf-desktop-light-de.png)

**Strompreis jetzt** zeigt dir auch die Einspeisevergütung. Bei einem
zeitvariablen Tarif kannst du den [Speicherwirkungsgrad](#monate-und-speicherverluste)
einbeziehen. So siehst du, was eine Kilowattstunde nach den Speicherverlusten kostet.

### Preise und Zeiten einrichten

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
<summary>Zeitfenster und dynamische Preisquelle im Dashboard ansehen</summary>

![Zeitvariabler Tarif mit Standardpreis und abweichenden Zeitfenstern](docs/images/vue-stromtarif-desktop-light-de.png)

![Dynamischer Tarif mit Strompreis-Sensor und Einspeisevergütung](docs/images/vue-stromtarif-dynamisch-desktop-light-de.png)

</details>

### Tarifvergleich

**Welcher Tarif ist günstiger, wenn der Wechselbonus wegfällt?** Bei
3.600 kWh Jahresverbrauch gewinnt im Beispiel „Fest 30“ dank 200 € Bonus
im ersten Jahr knapp. Ab dem zweiten Jahr ist „Nacht & Mittag“ bei gleichem
Verbrauch **195,30 € pro Jahr günstiger**.

| Angebot | Erstes Jahr | Pro Folgejahr |
| --- | ---: | ---: |
| Fest 30 | **1.009,00 €** | 1.209,00 € |
| Nacht & Mittag | 1.013,70 € | **1.013,70 €** |

Öffne **Tarif → Tarifvergleich**, gib deinen Jahresverbrauch ein und füge bis
zu vier Angebote mit Arbeitspreis, Grundgebühr und gegebenenfalls einem Bonus
hinzu. Bei zeitvariablen Angeboten schätzt du den Verbrauchsanteil je
Zeitfenster. Für den Rest gilt der Standardpreis.

Öffne **Kostenverlauf** und verschiebe den Regler für den Jahresverbrauch.
Wechsle zwischen **Erstes Jahr** und **Folgejahre**. So erkennst du, ab
welchem Verbrauch sich die Reihenfolge ändert.

Der Vergleich speichert deine Angaben in Home Assistant für dein Benutzerkonto.
Dein aktiver Tarif und die Ladesteuerung bleiben unverändert.
**Als PDF exportieren** öffnet den Druckdialog.

<details>
<summary>Beide Angebote mit Zeitfenstern, Kostenverlauf und Jahreskosten ansehen</summary>

![Tarifvergleich für 3.600 kWh Jahresverbrauch mit Kostenverlauf und Bonus im ersten Jahr](docs/images/vue-tarifvergleich-desktop-light-de.png)

</details>

## Ladefunktionen

Du bestimmst, wann der Speicher Strom aus dem Netz laden darf und wie viel
Platz für die Sonne bleibt. Du kannst im Editor mehrere Varianten ausprobieren.
Erst **Regel übernehmen** speichert deinen Entwurf und die aktiven Monate.
Bei der [Ladepause](#netzdienliches-laden) gilt die Monatsauswahl sofort.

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

### Entladesperre nach Netzladung

Ist der SAX um 02:45 Uhr fertig geladen und endet der Niedrigtarif um
05:00 Uhr, deckt das Netz bis 05:00 Uhr den restlichen Hausverbrauch.
Überschüssiger Solarstrom kann den Speicher bis zur **Gesamtgrenze** laden.

Das gilt für **alle Laderegeln**, auch für **Feste Startzeit** und
manuelles Laden. Die Integration speichert das Tarifende, sobald zwei
aufeinanderfolgende Messungen Netzbezug und Batterieladung bestätigen.
Ein neuer Ladeplan, ein manueller Stopp, das Ausschalten der Netzautomatik
und ein Regel- oder Tarifwechsel heben die Sperre nicht auf. Nach einem
Neustart gilt die gespeicherte Frist weiter.

Beim zeitvariablen Tarif zählt das zusammenhängende Niedrigtariffenster.
Beim dynamischen Tarif zählen die bekannten, direkt aufeinanderfolgenden
günstigen [Preisintervalle](#dynamisch-laden). Ohne erkennbares Tarifende
kann die Integration keine Frist setzen. Fällt die Verbindung zum SAX aus,
kehrt er nach seinem Geräte-Timeout von höchstens 300 Sekunden selbständig
zur SmartMeter-Regelung zurück.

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

Für den [Ladeplan aus dem Nachtbeispiel](#eine-nacht-mit-sax-power) brauchst
du einen **zeitvariablen Tarif** und eine [PV-Prognose](#pv-prognose).
Wähle unter **Laden → Laderegeln → Bearbeiten** die Karte **Bis zum Solarstrom**.
Bei interner Prognose steht die Leistungskurve direkt zur Verfügung.
Im externen Modus kannst du die Anlage aus `pv_forecast` auch hier unter
**PV-Prognose für den Solarstart** auswählen.

Die Automatik schätzt den Bedarf aus dem Verbrauch der letzten 1 bis
15 Minuten. Optional kannst du ein
[saisonales Verbrauchsprofil](#verbrauchsprognose) verwenden.
Der Solarstart ist der Beginn der ersten beiden aufeinanderfolgenden
Viertelstunden, in denen die erwartete PV-Leistung den jeweiligen Bedarf
deckt. Ohne passende PV-Prognose oder aktuelle Messwerte wartet die Automatik.

- **Maximales Netzladeziel** begrenzt die errechnete Ladung.
- **Mindestlademenge** erlaubt 0 kWh für den reinen Bedarf oder mindestens 0,5 kWh.
- Der **SOC-Puffer** legt fest, wie viel Ladung beim PV-Start möglichst übrig sein soll.

<details>
<summary>Wie sieht der Entwurf für 10 % Reserve am Morgen aus?</summary>

Oben siehst du noch den gespeicherten Nachtplan. Im Entwurf erhöhst du
den Puffer von 0 auf 10 % und die Gesamtgrenze von 80 auf 95 %.
Das maximale Netzladeziel bleibt bei 80 %. Damit bleiben mindestens
15 Prozentpunkte für Solarstrom frei.

![PV-Prognose für den Solarstart, maximales Netzladeziel von 80 %, 95 % Gesamtgrenze und SOC-Puffer](docs/images/vue-laderegel-solar-desktop-light-de.png)

</details>

**So liest du den gespeicherten Plan**

**Ohne Netzladung bis** zeigt die geschätzte Reichweite des Speichers,
**Solarstrom ab** den Zeitpunkt, ab dem die Sonne voraussichtlich den
Verbrauch deckt. Bei Bedarf plant die Automatik eine zusammenhängende
Ladung zum günstigsten Tarif. Fehlt vor dem PV-Start ein passendes
Fenster, wird keine teurere Zeit gewählt. Reicht die
Ladung nicht aus, zeigt die Karte die erwartete Lücke. **Ladung läuft**
erscheint erst, wenn der Speicher tatsächlich lädt.

Die Automatik berücksichtigt eine [bestätigte Entladesperre](#entladesperre-nach-netzladung)
schon bei der Planung. Wird die Sperre erst während des Ladens bestätigt,
können Ladeziel und Ladedauer sinken. Ohne Bestätigung bleibt der
ursprüngliche Plan maßgeblich. Mindestlademenge, SOC-Puffer und Ladegrenzen
gelten weiterhin. Die Entladesperre endet auch bei einer kürzeren Ladung
zum ursprünglichen Tarifende.

[Ladeplan auf dem Smartphone ansehen](docs/images/vue-laden-mobile-dark-en.png)

### Verbrauchsprognose

Im Beispiel erwartet die Automatik schon vor 6 Uhr einen deutlichen Anstieg
des Verbrauchs. Bis die Sonne um 07:15 Uhr den Bedarf deckt, braucht das Haus
laut Prognose noch **2,49 kWh**. Vergleiche die gestrichelte Prognose mit
der durchgezogenen Messkurve, um zu sehen, wie gut die Schätzung bisher passt.

![Verbrauchsprognose mit 2,49 kWh Bedarf bis 07:15 Uhr, sechs Vergleichstagen, Messlücke und gestrichelter Prognose](docs/images/vue-verbrauchsprognose-desktop-light-de.png)

Öffne **Verbrauchsprognose** über die **Übersicht** oder unter **Laden**.
Beide Schalter sind anfangs aus.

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

Die [Entladesperre](#entladesperre-nach-netzladung) umfasst das ganze
Preisintervall beim Ladestart, auch wenn nur ein Teil zum Laden benötigt
wird. Direkt anschließende Intervalle zählen dazu, wenn sie gleich günstig
oder günstiger sind, zum ursprünglichen Ladeplan gehören oder unter der
eingestellten Schonungsgrenze liegen. Bei **Preisgrenze** zählen auch
Preise bis einschließlich dieser Grenze. Eine Lücke beendet die bekannte
Preisfolge. Ein späterer Ausfall des Preissensors verkürzt die gespeicherte
Frist nicht.

Mit **Keine automatische Ladung** bleibt die automatische Netzladung auch
bei eingeschalteter Netzautomatik aus.

### Nach Bedarf

**Nach Bedarf** verwendet den morgigen Ertrag aus der [PV-Prognose](#pv-prognose).
Unter **Weitere Einstellungen** kannst du den anrechenbaren Anteil festlegen
und bei externer Prognose den Sensor **PV-Ertrag morgen** ändern.
Die Automatik zieht den anrechenbaren Anteil vom Ladebedarf ab. Bei 12,4 kWh Prognose und 70 %
sind das rund 8,7 kWh. Fehlen wichtige Speicherwerte, nutzt sie die
eingestellte Anzahl der günstigsten Stunden.

![Entwurf für die bedarfsgerechte Netzladung mit höchstens fünf Stunden und 70 % anrechenbarem PV-Ertrag](docs/images/vue-laderegel-bedarf-desktop-light-de.png)

<details>
<summary>Gespeicherten dynamischen Ladeplan mit angerechneter PV-Energie ansehen</summary>

![Dynamischer Ladeplan mit nächstem Start und 8,7 kWh angerechneter PV-Energie](docs/images/vue-stromtarif-prognose-desktop-light-de.png)

</details>

### Netzdienliches Laden

**Ist dein Speicher an sonnigen Tagen schon vor dem Mittag voll?** Mit
**Laden → Ladepause** kannst du das Laden auf später verschieben. Im Beispiel
sind für den Rest des Tages noch 24,3 kWh Solarstrom zu erwarten.
Das liegt über der eingestellten Schwelle von 8 kWh. Die Pause ist aktiv.

![Aktive Ladepause von 08:00 bis 13:00 Uhr für April bis September mit 24,3 kWh Restprognose und 8 kWh Mindestwert](docs/images/vue-ladepause-aktiv-desktop-light-de.png)

**Jetzt aktiv** erscheint erst, wenn die Pause tatsächlich läuft. Auch
[außerhalb des Zeitfensters](docs/images/vue-netzdienliches-laden-desktop-light-de.png)
siehst du die gespeicherten Zeiten.

1. Öffne **Pausenregel → Bearbeiten**. Stelle zum Beispiel 08:00 bis 13:00 Uhr
   ein und übernimm Start und Ende gemeinsam.
2. Wähle unter **Aktive Monate → Ändern** zum Beispiel April bis September.
   Jede Änderung gilt sofort.
3. Schalte die **Automatik** in der Karte **Ladepause** ein.

<details>
<summary>Zeitfenster und Mindestprognose im Editor ansehen</summary>

![Pausenregel mit Start und Ende auf der Zeitleiste, fünf Stunden Dauer und 8 kWh Mindestprognose](docs/images/vue-ladepause-zeiten-desktop-light-de.png)

</details>

Soll die Pause nur an sonnigen Tagen gelten, richte die [PV-Prognose](#pv-prognose)
für den **heute noch erwarteten Ertrag** ein. Bei externer Prognose kannst du
den Sensor auch direkt in der Ladepause unter **Prognosequelle** ändern. Unter
**Pausenregel → Bearbeiten** setzt du die **Mindest PV-Prognose**
in kWh. Fällt die Prognose unter den Mindestwert oder fehlt sie, darf der
Speicher schon vor dem Ende der Pause laden. Mit 0 kWh entfällt die
Prognoseprüfung. Eine wirksame Ladepause hat Vorrang vor der
Tarifsteuerung und der festen Startzeit.

Nutzt du noch ein manuelles Ladefenster mit Start **und**
Ende, dürfen sich Fenster und Pause in denselben Monaten nicht überschneiden.
Home Assistant lehnt dann eine Änderung der Monate ab. Übernimmst du ein
überlappendes Pausenfenster, werden beide Uhrzeiten geleert. Gleiche Start-
und Endzeiten schalten das Fenster aus.

## Bilanz

**Was bleibt nach den Ladekosten übrig?** In den ersten beiden
Septemberwochen liegt das Ergebnis im Beispiel an zwei Tagen im Minus.
Über alle 14 Tage ergibt sich ein Plus von **10,32 €**. Unter
**Werte als Tabelle** kannst du jeden Tag einzeln nachlesen.

![Bilanz vom 1. bis 14. September mit zwölf positiven und zwei negativen Tageswerten, insgesamt plus 10,32 €](docs/images/vue-bilanz-zeitraum-desktop-light-de.png)

Die **Netto-Ersparnis** ergibt sich aus den vermiedenen Netzbezugskosten
abzüglich Netzladekosten und entgangener Einspeisevergütung. Das Ergebnis
kann negativ sein. Grundgebühren, Finanzierung und Wartung sind nicht enthalten.
Wie deine Bilanz ausfällt, hängt von deinem Verbrauch, deinen Preisen und
dem Solarertrag ab.

- Bei **Deaktiviert** richtest du unter **Konfigurieren → Wirtschaftlichkeit**
  die Berechnung ein. Prüfe dabei Strompreis und Einspeisevergütung.
- Die Karte startet mit [**Heute**](docs/images/vue-ersparnis-desktop-light-de.png).
  Wähle **Woche**, **Monat** oder **Jahr**,
  um die Ersparnis seit Beginn des jeweiligen Kalenderzeitraums zu sehen.
  Der Betrag und die Datumsangabe wechseln gemeinsam. Fehlen Aufzeichnungen
  in der Langzeitstatistik von Home Assistant, bleibt der Wert unbekannt.
- Wähle **Zeitraum**, gib **Von** und **Bis** ein und klicke auf
  **Zeitraum anzeigen**. Beide Tage zählen mit. Die Balken zeigen
  abgeschlossene Intervalle. Die Summe kann bereits neuere Werte enthalten.
- Für die **Amortisation** trägst du unter **Konfigurieren → Wirtschaftlichkeit**
  die Investitionskosten ein. Ein bereits erwirtschafteter Ertrag zählt zur
  Amortisation und bleibt außerhalb der Kalenderwerte.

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

**Ein Bilanzneustart löscht bisherige Ergebnisse.** Die Aktion `sax_power.restart_economics_accounting`
setzt nach Bestätigung die Geldsummen und Tagesbilanzen zurück. Die
Energiezähler bleiben erhalten. Frühere Preise werden nicht nachberechnet.

Für ein [GitHub-Issue](https://github.com/dr-dimitri/sax-ha/issues) helfen
Home-Assistant-Version, Speicher-Firmware und die Diagnosedatei aus
**Einstellungen → Geräte & Dienste → SAX Power Home → Diagnose herunterladen**.

[Zurück zum Einstieg](#sax-power-home-für-home-assistant) ·
[Technische Dokumentation](DEVELOPMENT.md) · [Anforderungen](anforderung.yaml) ·
[Prüfübersicht](docs/vue-dashboard-parity.md)
