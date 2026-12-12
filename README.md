<p align="center">
  <img src="custom_components/sax_power/brand/logo.png" alt="SAX Power Home Logo" width="192">
</p>

<h1 align="center">SAX Power Home für Home Assistant</h1>

<p align="center">
  Den Speicher im Blick. Laden, wenn es passt.
</p>

Diese Integration verbindet deinen **SAX Power Home oder Home Plus** über
Modbus TCP mit Home Assistant. Du siehst, was der Speicher gerade macht,
legst Ladezeiten und Ladegrenzen fest und kannst seine Ersparnis verfolgen.
Alles läuft im lokalen Netzwerk, ohne Cloud-Konto und ohne YAML-Konfiguration.

[Installation](#installation) · [Einrichtung](#einrichtung) ·
[Dashboard](#dashboard) · [Tarifvergleich](#tarifvergleich) ·
[Entitäten](#wichtige-entitäten) · [Ladegrenze](#max-soc-sperre) ·
[Ladefunktionen](#ladefunktionen) · [Wirtschaftlichkeit](#tarifmodell-für-die-wirtschaftlichkeit) ·
[Energy-Dashboard](#energy-dashboard) · [Automationen](#aktionen-für-automationen) ·
[Fehlersuche](#diagnose-und-fehlersuche)

![SAX Power Home mit Ladezustand, Zelltemperatur, Leistung und Ladezyklen](docs/images/vue-allgemein-desktop-light-de.png)

## Voraussetzungen

- **Home Assistant ab 2026.8.2**. Die automatisierten Tests laufen mit
  **2026.8.2** und **2026.11.2**.
- **SAX Power Home oder Home Plus** mit aktiviertem Modbus TCP, im selben
  Netzwerk wie Home Assistant
- Für erweiterte Messwerte und Ladefunktionen: kompatible Firmware,
  empfohlen **Master V61 / Gateway V54 oder neuer**

Derzeit wird **ein SAX-Speicher je Home-Assistant-Installation** unterstützt.

## Installation

### Über HACS

1. **HACS → Integrationen → Benutzerdefinierte Repositories** öffnen.
2. `https://github.com/dr-dimitri/sax-ha` eintragen und **Integration** wählen.
3. Nach **SAX Power Home** suchen und installieren.
4. Home Assistant neu starten.

### Manuell

Den Ordner [`custom_components/sax_power`](custom_components/sax_power) in
`custom_components` deiner Home-Assistant-Konfiguration kopieren und
Home Assistant neu starten.

## Einrichtung

Unter **Einstellungen → Geräte & Dienste → Integration hinzufügen** nach
**SAX Power** suchen. Du brauchst die IP-Adresse des Speichers; die übrigen
Verbindungswerte kannst du normalerweise übernehmen:

| Einstellung | Standard |
| --- | --- |
| Port | 502 |
| Slave-ID, Basic Mode | 64 |
| Slave-ID, SunSpec-Modus | 100 |
| Aktualisierungsintervall der grundlegenden Messwerte | 10 Sekunden |
| Positiver Zählerwert bedeutet Netzbezug | Aus |

Die Verbindung wird vor dem Speichern geprüft. Im Anschluss kannst du die
zeitgesteuerte Netzladung vorbelegen und die Einrichtung abschließen.
Das Dashboard wird automatisch angelegt.

Weitere Optionen findest du unter **Einstellungen → Geräte & Dienste →
SAX Power Home → Konfigurieren**: Strompreis-Sensor, PV-Prognose,
verbrauchsbasierte Ladeplanung mit PV-Start und Wirtschaftlichkeit.
Ladezeiten, Monate und Ladegrenzen änderst
du direkt im Dashboard oder über die Entitäten des Geräts. Die Einstellungen
bleiben nach einem Neustart erhalten.

### Verbindung nachträglich ändern

Hat der Speicher eine neue IP-Adresse, wähle beim bestehenden
Integrationseintrag **Neu konfigurieren**. Dort lassen sich auch Port,
Slave-IDs und Aktualisierungsintervall ändern. Nach erfolgreicher Prüfung
lädt Home Assistant die Integration neu.

Zeigt die SAX-App bei eindeutigem Netzbezug (etwa während einer nächtlichen
Netzladung) Bezug an, während der Sensor **Netzleistung** Einspeisung meldet,
aktiviere unter **Neu konfigurieren** die Option **Positiver Zählerwert
bedeutet Netzbezug**. Bei manchen ADW200-Installationen meldet der Zähler
Netzbezug mit diesem Vorzeichen. Nach dem Speichern verwenden Netzleistung,
Phasenwerte, Ladesteuerung und die weitere Energiezählung die gewählte
Richtung. Bereits gezählte Energiemengen bleiben erhalten.

## Dashboard

Nach der Einrichtung findest du **SAX Power** in der Seitenleiste.
Die Bilder zeigen Beispieldaten. In der [Bilderübersicht](docs/vue-dashboard-parity.md#dashboard-screenshots)
findest du alle Ansichten auf Deutsch im hellen Design und auf Englisch im dunklen Design.

| Bereich | Was möchtest du tun? |
| --- | --- |
| [Allgemeine Informationen](#wichtige-entitäten) | Ladezustand, Leistung und Ladezyklen prüfen, Max. SOC einstellen oder den Speicher schalten |
| [Stromtarif](#stromtarif) | Preise hinterlegen, Ladeart wählen und den nächsten Ladestart prüfen |
| [Tarifvergleich](#tarifvergleich) | Bis zu vier Angebote mit deinem Jahresverbrauch vergleichen |
| [Netzdienliches Laden](#netzdienliches-laden) | Platz für Solarstrom lassen und die Ladepause nach Monaten und PV-Prognose steuern |
| [Amortisation](#ersparnisübersicht) | Netto-Ersparnis und verbleibende Investitionskosten ansehen oder einen Zeitraum auswerten |

Zahlen und Uhrzeiten speicherst du mit **Übernehmen**. Bei einer Ladepause
kannst du Anfang und Ende auch auf der 24-Stunden-Leiste verschieben.
Monatsschalter speichern jede Auswahl sofort. Vor dem Ein- oder Ausschalten
des Speichers fragt das Dashboard nach einer Bestätigung.

### Stromtarif

Unter **Tarif wechseln** wählst du den passenden Tarif. Die Einstellungen
des jeweils anderen Tarifs bleiben gespeichert.

- **[Zeitvariabel](#zeitgesteuerte-netzladung)** eignet sich für feste Tarifzeiten.
  Unter **Preise & Zeiten → Bearbeiten** trägst du Standardpreis und Zeitfenster ein.
- **[Dynamisch](#preisoptimiertes-laden)** verwendet einen Strompreis-Sensor.
  Unter **Preisverlauf** siehst du die heutigen Preise und, soweit verfügbar,
  die Preise für morgen.

Unter **Netzladung → Bearbeiten** wählst du die [Ladeart](#ladefunktionen).
Nach dem Speichern kannst du **Automatische Netzladung** einschalten.
Auch bei ausgeschalteter Automatik gelten die Preise für die Amortisation.

![Zeitvariabler Stromtarif: Preise und Zeiten links, Netzladung mit Netzladeziel und Automatik rechts](docs/images/vue-stromtarif-desktop-light-de.png)

<details>
<summary>So sieht das Dashboard auf dem Smartphone aus</summary>

<p>
  <img src="docs/images/vue-allgemein-mobile-dark-en.png" alt="Geräteübersicht auf dem Smartphone im dunklen Design, englische Sprache" width="320">
  <img src="docs/images/vue-stromtarif-mobile-dark-en.png" alt="Zeitvariabler Stromtarif mit gruppierten Preis- und Ladeeinstellungen auf dem Smartphone im dunklen Design, englische Sprache" width="320">
</p>

</details>

### Tarifvergleich

Hier kannst du Angebote durchrechnen, ohne den aktiven Stromtarif oder die
Ladesteuerung zu ändern.

1. Gib den **Jahresverbrauch** in kWh für alle Angebote ein.
2. Wähle **Tarif hinzufügen**. Trage den Brutto-Arbeitspreis in ct/kWh, die
   monatliche oder jährliche Grundgebühr und gegebenenfalls den Bonus ein.
3. Bei **Zeitvariabel** gibst du für jedes Zeitfenster Beginn, Ende, Preis und
   Anteil am Jahresverbrauch an. Für den Rest gilt der Standardpreis.
   Zeitfenster dürfen über Mitternacht reichen und sich nicht überschneiden.
4. Vergleiche **Kosten im ersten Jahr** und **Kosten pro Folgejahr**.
   Unter **Kostenverlauf** siehst du, wie sich ein anderer Verbrauch auswirkt.

**Beispiel mit 3.600 kWh pro Jahr**

Durch den einmaligen Bonus von 200 € ist „Fest 30“ im ersten Jahr um 4,70 €
günstiger. Ab dem zweiten Jahr sparst du mit „Nacht & Mittag“ bei gleichem
Verbrauch und unveränderten Preisen 195,30 € pro Jahr.

| Angebot | Erstes Jahr | Pro Folgejahr |
| --- | ---: | ---: |
| Fest 30 | 1.009,00 € | 1.209,00 € |
| Nacht & Mittag | 1.013,70 € | 1.013,70 € |

<details>
<summary>Beispiel mit Kostenkurven und Zeitfenstern ansehen</summary>

![Vergleich von Festpreis und zwei günstigen Zeitfenstern bei 3.600 kWh Jahresverbrauch](docs/images/vue-tarifvergleich-desktop-light-de.png)

[Tarifvergleich auf dem Smartphone](docs/images/vue-tarifvergleich-mobile-dark-en.png)

</details>

Home Assistant speichert den Vergleich automatisch für dein Benutzerkonto.
**Zurücksetzen** entfernt die Angebote und behält den Jahresverbrauch.
Über **Als PDF exportieren → Als PDF speichern** erhältst du im Druckdialog
die Tarifdetails und beide Kostenkurven.

## Wichtige Entitäten

Öffne in Home Assistant das SAX-Power-Gerät. Unter **Diagnose** findest du
weitere Messwerte. SOC steht für „State of Charge“, also den Ladezustand.

| Entität | Bedeutung |
| --- | --- |
| Ladezustand | Aktuelle Speicherfüllung in Prozent, auch SOC genannt |
| Netzleistung | Positiv: Netzbezug; negativ: Einspeisung |
| Lade-/Entladeleistung | Positiv: Entladung; negativ: Ladung |
| Voraussichtlich entladen um | Geschätzter Zeitpunkt, an dem die SOC-Untergrenze des Geräts erreicht wird |
| Ladeplanung bis PV-Start | Status der verbrauchsabhängigen Netzladung; Attribute mit Verbrauchsbasis, Ladezeiten, PV-Start und möglichem Fehlbetrag |
| Max. SOC | Globale Ladegrenze für den Speicher |
| Netzladen Max. SOC | Eigenes Ziel der zeitgesteuerten Netzladung, höchstens Max. SOC |
| Netzladung Min. SOC | Startschwelle der zeitgesteuerten Netzladung |
| Speicher On/Off | Speicher ein- oder ausschalten |

Dazu kommen getrennte Lade- und Entladeleistung, PV-Leistung, Zelltemperatur,
Energiezähler sowie Geräte-, Firmware- und Akkustatus. Die PV-Leistung ist
laut Hersteller nur mit dem Smart Meter **ADW200** vollständig verfügbar.
Andere Modelle können hier dauerhaft 0 W melden.

**Ladezyklen** steht direkt unter der entladenen Energie. Fehlt der Zählerstand
des Speichers, teilt das Dashboard die geladene Gesamtenergie durch die
gemeldete Speicherkapazität und zeigt zum Beispiel **12,5 (Errechnet)**.
Die Schätzung entspricht rechnerischen Vollzyklen seit Beginn der
Energieerfassung durch die Integration. Dafür müssen beide Messwerte
verfügbar sein.

Die Entladeprognose verwendet die durchschnittliche Entladeleistung der letzten
maximal 15 Minuten, die Batteriekapazität und den verbleibenden SOC oberhalb der
Geräte-Untergrenze. Nach mindestens einer Minute Messverlauf ab Entladebeginn
erscheint ein Zeitpunkt. Leerlauf und Ladeimpulse unter einer Minute fließen mit
0 W Entladeleistung ein. Sobald der Speicher mindestens eine Minute durchgehend
lädt, wird die Prognose zurückgesetzt. Nach Neustart, Messausfall oder ungültigen
Batteriewerten beginnt der Messverlauf ebenfalls neu; bis genügend Daten vorliegen
oder bei einem Durchschnitt von 0 W bleibt der Sensor unbekannt. Die Hochrechnung
setzt voraus, dass sich der bisherige Verbrauch fortsetzt.
Die Sensorattribute enthalten die Beobachtungsdauer in Minuten, die mittlere
Entladeleistung in Watt und den Messzeitpunkt. Damit lässt sich die Grundlage
der Hochrechnung auch in eigenen Automationen verwenden.

## Max-SOC-Sperre

**Max. SOC** begrenzt den Ladezustand für die Ladefunktionen der Integration
und für PV-Überschuss. Mit 80 % bleibt beispielsweise Platz im Speicher;
bei 100 % greift keine niedrigere Ladegrenze.

Die Sperre pausiert **Laden und Entladen**. Wird die Grenze innerhalb eines
Ladezeitfensters erreicht, bleibt die Pause bis zu dessen Ende aktiv.
Außerhalb solcher Zeitfenster gibt anhaltender Netzbezug den Speicher wieder
für den Hausverbrauch frei.

### Regelmäßige Zellkalibrierung

Bei einer Grenze unter 100 % nutzt die Integration regelmäßig eine volle
Ladung zur Zellkalibrierung: Am dritten Kalendertag nach der letzten
Volladung wird das Ladeziel vorübergehend auf 100 % gesetzt. Die Funktion
wartet auf die nächste reguläre Lademöglichkeit und startet dafür keine
zusätzliche Netzladung. Deine eingestellten Grenzen bleiben erhalten.
Bei verbrauchsbasierter Ladeplanung steigen dafür nur die wirksamen SOC-Grenzen
auf 100 %. Überbrückungsbedarf, Mindestlademenge und Tarifpreisfenster bestimmen
weiterhin den Auftrag bis zum PV-Start.

Die Diagnose-Entitäten **Zellkalibrierung aktiv** und **Nächste
Zellkalibrierung** zeigen Status und Datum. Eine Volladung am 12. September
bedeutet also: nächste Fälligkeit am 15. September.

## Ladefunktionen

| Dein Ziel | Tarif | Einstellung oder Anleitung |
| --- | --- | --- |
| In den günstigsten Zeitfenstern bis zu einem festen Ladestand laden | Zeitvariabel | [Festes Netzladeziel](#zeitgesteuerte-netzladung) |
| Nur die Zeit bis zum nächsten Solarstrom überbrücken | Zeitvariabel | [Nur Bedarf bis Solarstrom](#verbrauchsabhängig-bis-zum-pv-start-laden) |
| Jedes Fenster unter dem Standardpreis nutzen | Zeitvariabel | [In allen Niedrigtarifen](#netzladung-in-allen-niedrigtarifen) |
| Täglich zur selben Zeit beginnen | Beide | [Ab fester Uhrzeit](#netzladung-ab-fester-uhrzeit) |
| Nach aktuellen oder vorhergesagten Preisen laden | Dynamisch | [Preisoptimiertes Laden](#preisoptimiertes-laden) |
| Platz für die PV-Mittagsspitze lassen | Beide | [Netzdienliches Laden](#netzdienliches-laden) |

Beim Tarifwechsel bleibt der Zustand der automatischen Netzladung erhalten.
Ist das Zielprofil unvollständig, bleibt die Automatik bis zur Einrichtung aus.
Eine wirksame PV-Ladepause hat Vorrang vor der Preisoptimierung.

<details>
<summary>Ladearten, Wirkungsgrad und aktive Monate im zeitvariablen Tarif</summary>

![Netzladung bearbeiten mit vier Ladearten, SOC-Grenzen und Monatsauswahl](docs/images/vue-stromtarif-ladearten-desktop-light-de.png)

[Ladearten auf dem Smartphone](docs/images/vue-stromtarif-ladearten-mobile-dark-en.png)

</details>

### Netzladung ab fester Uhrzeit

Bei beiden Tarifarten kannst du unter **Stromtarif → Netzladung → Bearbeiten**
die Ladeweise **Ab fester Uhrzeit** wählen. Trage den **Täglichen Ladestart**
ein, etwa **02:00**, stelle das **Netzladeziel (%)** ein und bestätige mit
**Übernehmen**. Schalte anschließend **Automatische Netzladung** ein.

Der Speicher lädt täglich ab dieser Uhrzeit bis zum maximalen Netzlade-SOC,
auch wenn sein SOC bereits oberhalb der bisherigen Startschwelle liegt.
Im zeitvariablen Tarif prüft **Nur wenn rentabel** auch ab dieser Uhrzeit den Strompreis. Die aktiven
Netzlademonate, PV-Überschussprüfung und globale SOC-Grenze gelten weiterhin;
die bestehende Zellkalibrierung kann die Grenzen vorübergehend auf 100 % anheben.
Nach Erreichen des Ziels wird erst am nächsten täglichen Start wieder geladen.
Ein Neustart erhält den Tagesabschluss und setzt eine noch laufende Ladung fort.
Die Startzeit verwendet die in Home Assistant eingestellte Zeitzone.

### Netzladung in allen Niedrigtarifen

Bei einem aktiven zeitvariablen Tarif kannst du unter **Stromtarif → Netzladung
→ Bearbeiten** die Ladeart **In allen Niedrigtarifen** wählen. Mit
eingeschalteter automatischer Netzladung startet der Speicher am Beginn
eines Fensters, dessen Arbeitspreis unter dem Standardpreis liegt, sofern
der SOC unter dem Netzladeziel liegt. Preisfenster mit unterschiedlichen
Rabatten qualifizieren sich unabhängig voneinander. Netzlademonate, die
globale Max-SOC-Grenze und die Priorität für PV-Überschuss gelten weiterhin.

### Speicherwirkungsgrad und rentable Netzladung

Im zeitvariablen Tarif findest du unter **Stromtarif → Netzladung → Bearbeiten**
zwei zusätzliche Einstellungen. Mit **Speicherwirkungsgrad berücksichtigen**
gibst du an, wie viel der gekauften Energie nach dem Laden und Entladen nutzbar
ist. Voreingestellt sind 88 %. Ohne Häkchen rechnet die Integration mit 100 %.
Unter **Preise & Zeiten** steht der Strompreis nach Speicherladung für jedes
Fenster. Bei 22 ct/kWh und 88 % kostet die nutzbare Kilowattstunde 25 ct.

Sobald du den Speicherwirkungsgrad berücksichtigst, kannst du **Nur wenn rentabel**
einschalten. Dann lädt die Automatik nur, wenn der Preis je nutzbarer Kilowattstunde
unter dem Standardpreis liegt. Bei einem Standardpreis von 25 ct/kWh entfällt
die Netzladung im Beispielfenster. Bei 26 ct/kWh ist die Preisbedingung erfüllt.
Schaltest du den Wirkungsgrad aus, wird auch **Nur wenn rentabel** abgewählt.
Bei eingeschalteter Automatik zeigt die Ladeplanung, ob das aktuelle Fenster
diese Bedingung erfüllt. Schaltest du die automatische Netzladung aus,
bestätigt die Ladeplanung das Ausschalten und blendet den bisherigen Auftrag aus.

### Zeitgesteuerte Netzladung

Wähle im Tab **Stromtarif** den Tarif **Zeitvariabel**. Er passt zu festen
günstigen Tarifzeiten, etwa einem Nachttarif. Die Einrichtung hat drei Schritte:

1. Öffne **Preise & Zeiten → Bearbeiten**. Trage die Preise aus deinem
   Vertrag in **ct/kWh** ein und speichere den Tarif. Außerhalb der
   Preisfenster gilt der Standardpreis.
2. Öffne **Netzladung → Bearbeiten**. Wähle **Festes Netzladeziel** für einen
   festen Prozentwert oder **[Nur Bedarf bis Solarstrom](#verbrauchsabhängig-bis-zum-pv-start-laden)**
   für eine Ladung nach Verbrauch und PV-Prognose.
3. Speichere die Einstellungen und schalte **Automatische Netzladung** ein.
   Der Speicher lädt, sobald die angezeigten Bedingungen erfüllt sind.

#### Startschwelle und Ladeziel

Wählst du **Festes Netzladeziel**, startet die Ladung im günstigen Zeitfenster,
sobald der Ladezustand die eingestellte Startschwelle unterschreitet.
Die Schwelle darf höchstens so hoch wie das Netzladeziel sein. Ein Sonderfall ist **0 %**. Damit kann die Ladung bei
genau 0 % beginnen, sofern das Ziel höher liegt.

| Einstellung im Dashboard | Entität in Home Assistant | Wirkung |
| --- | --- | --- |
| Ladestart unter (%) | Netzladung Min. SOC | Startschwelle bei festem Ziel |
| Netzladeziel (%) | Netzladen Max. SOC | Obergrenze für die zeitgesteuerte Netzladung |
| Max. SOC | Max. SOC | Globale Grenze, auch für Solarstrom |

Bei **Nur Bedarf bis Solarstrom** ersetzt die Bedarfsberechnung die
Startschwelle. Das Ziel heißt dann **Maximales Netzladeziel (%)**.
Eine fällige [Zellkalibrierung](#regelmäßige-zellkalibrierung) kann beide
Obergrenzen vorübergehend auf 100 % anheben.

**Übernehmen** speichert die geänderten Zahlen gemeinsam. Bei einem Fehler
bleibt das betroffene Feld zur Korrektur geöffnet. **Abbrechen** verwirft
ungespeicherte Eingaben. Bereits bestätigte Ladearten und Monate bleiben erhalten.

#### Ladeplanung und Prognose

Die **Ladeplanung** zeigt, wie lange der Speicher voraussichtlich bis zur
unteren Ladegrenze reicht. Das funktioniert auch bei ausgeschalteter Automatik,
sobald genügend [Verbrauchsdaten](#wichtige-entitäten) vorliegen.

Die **PV-Ertragsprognose** zeigt den Ertragswert in kWh. Solange noch kein Wert
vorliegt, erscheint **Warte auf Ertragswert …**; bei einem Abruffehler
**Ertragswert derzeit nicht abrufbar**. Bereits gelesene gültige Werte bleiben
bei vorübergehenden Ausfällen erhalten. Der PV-Start wird separat aus den
Zeitabschnitten der Solarprognose berechnet und kann bereits bekannt sein,
während der Ertragswert noch fehlt.

Nach dem Start oder einem Quellenwechsel ruft die Integration den Wert sofort
ab. Bis zum ersten gültigen Wert wiederholt sie den Abruf alle 30 Sekunden,
danach alle zehn Minuten. Änderungen der Quelle erscheinen sofort.

#### Wann die Automatik lädt

Bei festem Ziel zählen die günstigsten Abschnitte des Tages. Dazu gehören
auch Lücken zwischen Preisfenstern, wenn der Standardpreis am günstigsten ist.
Für [alle Niedrigtarife](#netzladung-in-allen-niedrigtarifen) gilt eine andere
Regel. Dort zählt jedes Fenster unter dem Standardpreis.

**Beispiel:** Günstigster Tarifabschnitt von 01:00 bis 05:00 Uhr,
Startschwelle 40 %, Netzladeziel 70 %
und globale Grenze 90 %. Liegt der Speicher im Zeitfenster unter 40 %, lädt
er bis 70 % oder bis 05:00 Uhr. PV-Strom darf anschließend weiter bis 90 %
laden. Nach tatsächlich erfolgter Netzladung bleibt die Entladung bis zum
Fensterende gesperrt. Fehler bei der Gerätesteuerung findest du im
[Home-Assistant-Protokoll](#diagnose-und-fehlersuche).

Der gespeicherte Tarif gilt sofort. Bei ungültigen Tarifdaten startet keine
automatische Tarifladung. Separate Start- und Endzeiten der Home-Assistant-
Entitäten bleiben für andere Tarifmodelle gespeichert. Beim Rückwechsel
entfällt ein gespeichertes Zeitfenster, falls es die PV-Ladepause überschneidet.

Erkennt die Integration ausreichend PV-Überschuss, beendet sie die
Netzladung und der Speicher kann Sonnenstrom nutzen.

#### Verbrauchsabhängig bis zum PV-Start laden

![Zusammengefasste, dauerhaft sichtbare Ladeplanung](docs/images/vue-stromtarif-prognose-desktop-light-de.png)

<details>
<summary>Prognose und Ladeplan auf dem Smartphone</summary>

<img src="docs/images/vue-stromtarif-prognose-mobile-dark-en.png" alt="Zusammengefasste Ladeplanung auf dem Smartphone im dunklen Design, englische Sprache" width="320">

</details>

Wähle unter **Stromtarif → Netzladung → Bearbeiten** die
Ladeweise **Nur Bedarf bis Solarstrom**. Sie verwendet dieselbe gespeicherte
Einstellung wie die Option unter **Konfigurieren**. Zum Einschalten müssen
ein zeitvariabler Tarif und eine PV-Start-Quelle konfiguriert sein. Mit
**Festes Netzladeziel** wechselst du jederzeit zurück zur festen SOC-Steuerung.
Solange diese Ladeplanung eingeschaltet ist, bleibt ihre PV-Start-Quelle
erforderlich. Du kannst sie unter **Preise & Zeiten → Bearbeiten → Zusätzlich: Solarprognose für die Ladeplanung** ersetzen;
zum Entfernen schaltest du zuerst die verbrauchsbasierte Ladeplanung aus.
Ein abgelehnter Speicherversuch erhält deine Eingaben und die bisherigen Werte.
Schalte **Automatische Netzladung** ein. Die ausgewählten
Monate gelten weiterhin. Die Planung berechnet aus dem Verbrauch der letzten
1 bis 15 Minuten, wie viel Energie bis zum erwarteten PV-Start fehlt.

Unter **Mindestlademenge (kWh)** bedeutet **0 kWh**, dass die Netzladung genau
nach diesem Bedarf geplant wird. Für eine feste Mindestmenge kannst du **0,5 bis
100 kWh** in **0,1-kWh-Schritten** einstellen. Voreingestellt ist **1,0 kWh**.

Der **SOC-Puffer (%)** gibt an, welchen Akkustand du bis zum PV-Start möglichst
behalten möchtest. Stellst du **10 %** ein und der SOC würde bis dahin auf
**6 %** sinken, plant die Integration eine Netzladung im günstigen Tarif. Sie
richtet den Start am erwarteten Erreichen der 10 % aus. Liegt der Akkustand
bereits darunter, berücksichtigt sie auch die Energie zum Auffüllen des Puffers.
Voreingestellt sind **0 %**. Die Geräte-SOC-Untergrenze gilt immer.
Lassen **Netzladen Max. SOC** oder die globale Grenze **Max. SOC** weniger Platz,
begrenzt der verfügbare Platz die Lademenge. Die Bedarfsberechnung ersetzt die
Startschwelle **Netzladung Min. SOC**.

Die erlaubten Ladezeiten stammen ausschließlich aus den **Tarifpreisfenstern**
deines gespeicherten tageszeitabhängigen Tarifs. Verwendet werden dessen
günstigste Abschnitte, einschließlich Zeiten mit Standardpreis, wenn dieser am
günstigsten ist. Gibt es vor dem PV-Start keinen solchen Abschnitt, wird keine
teurere Ersatzzeit gewählt. Ein Ladeabschnitt muss lang genug für die
Mindestlademenge sein, gegebenenfalls begrenzt durch den verfügbaren Platz bis
zur SOC-Obergrenze. Die gemeinsame Tarifquelle gilt auch für feste SOC-Ladung.
Bei Verbrauchsplanung blendet das Dashboard die Min.-SOC-Startschwelle aus.

Meldet der Speicher **0 % Akkustand**, beginnt die Netzladung bei **Festes
Netzladeziel** und **Nur Bedarf bis Solarstrom** mit dem ersten nutzbaren
Niedertarif. Ist der Niedertarif bereits aktiv, kann die Ladung sofort
beginnen. Die **Ladeplanung** zeigt den vorgesehenen Start an. Bei **Nur
Bedarf bis Solarstrom** kann sie den Hausverbrauch auch dann aus dem
gemessenen Netzbezug bestimmen, wenn der leere Speicher bereits stillsteht.
Die Bedarfsplanung berücksichtigt weiterhin Mindestlademenge, SOC-Puffer,
Ladegrenzen und PV-Prognose.

Wähle in den Integrationsoptionen als **PV-Prognose-Sensor** einen Sensor deiner
Integration `pv_forecast`. Die Ladeplanung liest darüber die 15-Minuten-Prognose
der gesamten PV-Anlage. Als PV-Start gilt der Beginn von mindestens zwei
aufeinanderfolgenden Prognoseintervallen, deren mittlere PV-Leistung den
beobachteten Verbrauch deckt, also mindestens 30 Minuten. Die PV-Vorschau wird
zwischengespeichert und frühestens nach 60 Sekunden neu abgerufen. Sonnenaufgang
oder die prognostizierte Tagesenergiemenge allein bestimmen den Start nicht.
Ohne passende PV-Prognose, ausreichenden vorhergesagten Ertrag oder gültige
Batteriemesswerte startet keine geplante Netzladung.

Unter **Stromtarif → Netzladung** steht der Ladebedarf in der Überschrift
**Ladeplanung**. Darunter siehst du die Reichweite ohne Netzladung, das geplante
Ladefenster und den erwarteten PV-Start. Bei einer geplanten Ladung erscheinen
Lademenge und Ladeziel. Reicht die Energie bis zum PV-Start voraussichtlich
nicht aus, zeigt die Karte die Fehlmenge und ein verfügbares Teilladefenster.
Mindestlademenge und SOC-Puffer findest du in den Netzladeeinstellungen darüber.

Startzeit und Restdauer berücksichtigen die gemessene Netzladekurve.
Von 0 auf 90 % brauchte der Speicher rund **2 Stunden 43 Minuten**,
von 90 auf 99 % weitere **58 Minuten**. Für das letzte Prozent sind
etwa 13 Minuten angesetzt. Bei geringerer Ladeleistung dauert es länger.

Die Planung zieht den Ladebeginn um bis zu **zehn Minuten** vor. Ein für
03:00–04:00 Uhr berechneter Ladeblock beginnt dann um 02:50 Uhr und endet
um 03:50 Uhr. Beginnt der günstige Tarif erst um 02:55 Uhr, verschiebt sich
der Block auf 02:55–03:55 Uhr. Auch die aktuelle Uhrzeit und der freie Platz
bis zur SOC-Obergrenze begrenzen den Vorlauf.

Geplant wird jeweils eine zusammenhängende Ladung. Während sie läuft, bleibt
ihre Verbrauchsbasis erhalten, auch wenn der Entladeprognose-Sensor durch die
Ladung zurückgesetzt wird. Bei planmäßigem Verlauf endet die Ladung beim
berechneten SOC-Ziel oder zur geplanten Zeit. Liegt der gemessene Zuwachs zum
geplanten Ende unter der Mindestlademenge, kann die Ladung bis zu dieser Menge
weiterlaufen. Das ursprüngliche Tarifende oder der geplante PV-Start beenden
die Ladung spätestens. Fehlende Messdaten oder Prognosen können sie vorher
unterbrechen. Nach Abschluss darf der Speicher wieder normal entladen. Eine
neue Planung benötigt mindestens eine Minute nach dem Ladeende und wieder
gültige Verbrauchsmessungen. Ein Neustart verwirft den Auftrag und benötigt
neue Messungen.

PV-Überschuss, manuelle Ladung und die bestehenden Ladegrenzen werden weiterhin
berücksichtigt. Bei fälliger Zellkalibrierung steigen die wirksame globale
SOC-Grenze und die Netzlade-SOC-Grenze auf 100 %. Überbrückungsbedarf und
Mindestlademenge gelten weiterhin innerhalb der Tarifpreisfenster. Das verborgene
Netzladezeitfenster und Min. SOC werden auch dann nicht verwendet; eine
zusätzliche Vollladung aus dem Netz wird nicht gestartet. PV oder ein entsprechend
hoher Überbrückungsbedarf können den Speicher bis 100 % bringen.

### Netzdienliches Laden

Unter **Solarprognose für die Ladepause** kannst du den Sensor für den heute verbleibenden
Solarertrag auswählen und speichern. Verwende einen Energiesensor, keine
aktuelle Leistung. Diese Auswahl gehört nur zur Ladepause; die Prognosequelle
des dynamischen Tarifs bleibt davon unabhängig. Die bestätigte Prognose zeigt,
ob die eingestellte Schwelle erreicht wird.

Eine Ladepause hält morgens Kapazität frei, damit der Speicher mehr von der
PV-Mittagsspitze aufnehmen kann. Typisch wäre eine Pause von 08:00 bis
13:00 Uhr in den Monaten Mai bis August.

![Netzdienliches Laden mit auswählbarer PV-Quelle, Ladepause und aktiven Monaten](docs/images/vue-netzdienliches-laden-desktop-light-de.png)

Aktiviere **Netzdienliches Laden**, lege Start und Ende der Ladepause fest
und wähle die Monate. Außerhalb dieser Zeiten arbeitet der Speicher normal.

Wähle den Sensor direkt unter **Solarprognose für die Ladepause → Bearbeiten**.
Alternativ findest du ihn in den Integrationsoptionen unter **Konfigurieren**
als **PV-Prognose-Sensor für die Ladepause (heute verbleibend)**.
Die Einstellung **Mindest PV-Prognose** entscheidet, ob die Pause sinnvoll ist:
Bei 8 kWh gilt sie nur, wenn mindestens 8 kWh Ertrag erwartet werden.
Liegt die Prognose darunter oder fehlt sie, darf der Speicher früher laden.
Mit **0 kWh** schaltest du die Prognoseprüfung aus.

Die Ladepause braucht eine eigene Prognose für den **Rest des heutigen Tages**.
Die Prognose für **Smart** bezieht sich auf morgen. Fehlt bei einem Mindestwert
über 0 kWh die Quelle für heute, weist der Status im Zeitfenster darauf hin.

### Preisoptimiertes Laden

Der Tarif **Dynamisch** im Tab **Stromtarif** nutzt einen vorhandenen Strompreis-Sensor,
zum Beispiel von Tibber, Nordpool, EPEX Spot, ENTSO-E oder aWATTar.
Die Integration ruft selbst keine Preise vom Anbieter ab.

![Dynamischer Stromtarif: Preisquelle, Ladeweise und Aktivierung im gleichen Aufbau](docs/images/vue-stromtarif-dynamisch-desktop-light-de.png)

<details>
<summary>Dynamischer Tarif auf dem Smartphone</summary>

<p>
  <img src="docs/images/vue-stromtarif-dynamisch-mobile-dark-en.png" alt="Dynamischer Tarif mit gruppierten Preis- und Ladeeinstellungen im dunklen Design, englische Sprache" width="320">
  <img src="docs/images/vue-stromtarif-ladehilfe-mobile-dark-en.png" alt="Geöffnete dynamische Ladeeinstellungen auf dem Smartphone mit Ladeziel und maximaler Ladezeit" width="320">
</p>

</details>

Die Einrichtung besteht aus drei Schritten:

1. Wähle unter **Preise & Zeiten → Bearbeiten** deinen Strompreis-Sensor
   und trage die Einspeisevergütung in ct/kWh ein. Bestätige mit **Übernehmen**.
2. Öffne **Netzladung → Bearbeiten**. Wähle, wie der Speicher laden soll,
   und stelle den gewünschten maximalen Speicherfüllstand ein. Bestätige
   geänderte Zahlen gemeinsam mit **Übernehmen** oben.
3. Schalte anschließend **Automatische Netzladung** ein.
   Der Status erklärt, ob die Ladung läuft oder worauf sie wartet.

Preis-Einheit und Vorschauattribut werden automatisch erkannt. Die erweiterten
Einstellungen erlauben weiterhin eigene Vorgaben; vorhandene Werte bleiben
bis zum Übernehmen oder Abbrechen erhalten. Unterstützt werden EUR/kWh, ct/kWh,
EUR/MWh und ct/MWh. Ein Klick auf den Hauptschalter zeigt sofort den Fortschritt;
der Haken folgt der Bestätigung aus Home Assistant, ohne auf die
Gerätekommunikation zu warten.

**Währung prüfen**

Verwende einen Sensor mit Europreisen. Ein Sensor mit einer anderen
Währung setzt die preisbasierte Ladeplanung aus. Ein Hinweis erscheint
unter **Einstellungen → System → Reparaturen**.
Auch die Preisvorschau muss Europreise liefern. Die Einheit manuell
zu überschreiben ist nur für falsche Metadaten bei bereits korrekten Euro- oder
Centwerten gedacht.

Eine PV-Prognose ist optional. Den Anteil des vorhergesagten Solarertrags,
der für die Speicherladung nutzbar ist, kannst du in den erweiterten
Einstellungen als ganze Prozentzahl von 0 bis 100 angeben. Bei 70 % werden
beispielsweise von 10 kWh Vorhersage 7 kWh angerechnet.

| Ladeweise | Wann wird geladen? |
| --- | --- |
| Bedarfsgerecht laden (Smart) | In günstigen Stunden, abgestimmt auf Speicherfüllung und optionalen PV-Ertrag |
| Günstigste Stunden nutzen (Relativ) | In der eingestellten Anzahl der günstigsten Stunden des 24-Stunden-Zyklus |
| Bis zu einem festen Preis laden (Absolut) | Solange der aktuelle Preis höchstens der eingestellten Grenze entspricht |
| Ab fester Uhrzeit | Täglich ab der gespeicherten Uhrzeit, unabhängig vom Preis und der SOC-Startschwelle, bis zum eigenen Netzladeziel |
| Keine automatische Ladung (Aus) | Preisautomatik aus; Einstellungen bleiben erhalten |

Die Ansicht zeigt nur die Felder, die zur gewählten Ladeweise passen.
Für **Absolut** legst du den höchsten erlaubten Preis fest. Bei **Smart**
und **Relativ** begrenzt du die Ladedauer. Hier greift keine Preisobergrenze.
Auch die günstigsten verfügbaren Stunden können teuer sein.
Bei den preisabhängigen Ladeweisen ist das **Netzladeziel (%)** dieselbe globale Obergrenze wie
**Max. SOC** und gilt auch für PV-Ladung. Zeitbudget, Preise und PV-Prognose
können dazu führen, dass weniger Netzstrom geladen wird.
**Ab fester Uhrzeit** verwendet dagegen das separate Netzladeziel und die
Netzlademonate aus dem oben beschriebenen täglichen Start.

**Relativ** und **Smart** benötigen eine Preisvorschau. Sie planen in festen
24-Stunden-Zyklen; neue Preise können noch nicht begonnene Ladefenster
verschieben. Ein Neustart verlängert die eingestellte Ladedauer nicht.
**Smart** verwendet den **PV-Prognose-Sensor (optional)** aus
**Preise & Zeiten**, getrennt vom heutigen Rest-Ertrag der Ladepause.
Wähle hier einen Energiesensor für den gesamten erwarteten Ertrag morgen;
der nutzbare Anteil berücksichtigt Eigenverbrauch und Verluste.
**Smart** reduziert die Netzladung um den nutzbaren PV-Ertrag und berechnet
die Zeit bis zum verbleibenden Netzladeziel aus der Ladekurve. Deckt die
Prognose den Bedarf vollständig, entfällt die Netzladung. **Maximale Ladezeit je 24 Stunden**
bleibt die Obergrenze; das Ladeziel ist **Max. SOC**.
Fehlen Messwerte für Speicherfüllung, Kapazität oder Ladeleistung, nutzt
Smart die eingestellte Anzahl der günstigsten Stunden. Die Übersicht zeigt
die bestätigten Einstellungen; allein das Öffnen des Einstellbereichs
verändert keine Werte. Preisabhängige Ladeweisen wählst du direkt per Klick.
**Ab fester Uhrzeit** wird erst zusammen mit der eingegebenen Startzeit übernommen.
Der gemeinsame Button **Übernehmen** speichert die geänderten Zahleneingaben
und schließt den Bereich bei Erfolg. Bei Fehlern bleiben die Eingaben erhalten.

![Dynamischer Tarif: alle passenden Ladeeinstellungen direkt sichtbar](docs/images/vue-stromtarif-ladehilfe-desktop-light-de.png)

Die beim **Bearbeiten** direkt sichtbare Grenze
**Speicher bei günstigem Strom schonen bis (ct/kWh)** (Neutralpreis) bestimmt, unter welchem Strompreis der Speicher
pausiert, wenn gerade keine Netzladung läuft. Bei **Relativ** und **Smart**
gilt das für alle nicht zum Laden ausgewählten Stunden unter diesem Wert,
auch unterhalb der absoluten Preisgrenze oder bei erschöpfter Ladedauer.
Die Preisgrenze hat dabei keine Wirkung. Bei **Absoluter Preis** bleibt die
Pause auf das Band zwischen Preisgrenze und Neutralpreis begrenzt; nur hier
muss der Neutralpreis oberhalb der Preisgrenze liegen.

Während der Pause kommt der Hausverbrauch aus dem Netz. Ausreichender
PV-Überschuss und die bestehenden Vorränge anderer Ladefunktionen bleiben
wirksam. Ab einschließlich Neutralpreis steht der Speicher wieder für den
normalen Betrieb zur Verfügung. Ohne gültigen Neutralpreis gibt es keine
Preis-Pause.
Der Status und **Nächster Start** zeigen, worauf die Automatik gerade wartet.

### Zeitfenster und Überschneidungen

Zeitfenster dürfen über Mitternacht reichen. Gleiche Start- und Endzeiten
oder fehlende Zeiten bedeuten ein inaktives Fenster.

Netzladung und netzdienliches Laden dürfen sich **in denselben Monaten nicht
überschneiden**. Eine unzulässige Monatsauswahl wird abgelehnt. Bei einer
überschneidenden Zeitänderung leert die Integration die betroffene Zeit;
beim gemeinsamen Übernehmen im Dashboard beide Grenzen. Home Assistant
zeigt dazu eine Benachrichtigung. Setze geleerte Zeiten über die
Zeit-Entitäten auf der Geräteseite neu.

## Tarifmodell für die Wirtschaftlichkeit

Unter **Konfigurieren** wählst du das Tarifmodell für die Geldbilanz.
Das ist optional; Messwerte und die bisherigen Ladefunktionen sind auch ohne
diese Auswertung verfügbar. Ein gespeicherter tageszeitabhängiger Tarif
bestimmt zugleich die erlaubten Ladezeiten der zeitgesteuerten Netzladung.

| Tarifmodell | Eingaben |
| --- | --- |
| Deaktiviert | Keine Geldbilanz; Grundeinstellung |
| Festpreis | Ein Arbeitspreis für den ganzen Tag |
| Tageszeitabhängig | Ein Standard-Arbeitspreis und bis zu acht abweichende Zeitfenster |
| Dynamisch | Derselbe Strompreis-Sensor wie beim preisoptimierten Laden |

Bei einem aktiven Tarif gehört die **Einspeisevergütung** dazu. Alle Preise
werden als Brutto-Arbeitspreise in **ct/kWh** erfasst und angezeigt; etwa
32,00 ct/kWh für einen Arbeitspreis von 0,32 Euro pro kWh. Geldbilanzen und
Investitionskosten bleiben Eurobeträge. Beim tageszeitabhängigen
Tarif dürfen sich Fenster nicht überschneiden; außerhalb der Fenster gilt
der Standardpreis. Maßgeblich ist die Home-Assistant-Zeitzone. Den
hinterlegten Plan bearbeitest du als Administrator im Tab **Stromtarif** unter
**Preise & Zeiten → Bearbeiten**. Derselbe Editor ist unter **Dein Stromtarif →
Bearbeiten** im Tab **Amortisation** verfügbar.
Der Editor klappt direkt in der Karte auf: Standardpreis, Einspeisevergütung
und vorhandene Zeitfenster mit **Von**, **Bis** und **Preis**. Über
**Zeitfenster hinzufügen** lassen sich bis zu acht Fenster anlegen; Fenster
über Mitternacht sind möglich. **Übernehmen** übernimmt das vollständige Profil
und klappt den Editor zu, **Abbrechen** verwirft den Entwurf. Fehler oder
zwischenzeitliche Tarifänderungen werden angezeigt und überschreiben keine
gespeicherten Werte. Der Standardpreis gilt außerhalb der Fenster und ist
ein Arbeitspreis pro kWh; monatliche Grundgebühren gehören nicht dazu.

Nach der erstmaligen Auswahl von **Tageszeitabhängig**
vervollständigst du das Profil im Dashboard. Bis dahin gibt es keinen gültigen
Tarif und keine automatische Tarifladung. Den Festpreis bearbeitest du
weiterhin unter **Konfigurieren**, die dynamische Einspeisevergütung auch
direkt unter **Stromtarif → Preise & Zeiten → Bearbeiten**.

Diese Preisfenster dienen der
Geldbilanz und bestimmen den erlaubten Niedertarifbereich für feste SOC-Ladung
und verbrauchsbasierte Ladeplanung. Beide verwenden dieselben günstigsten
täglich vorkommenden Tarifabschnitte einschließlich Lücken zum günstigen
Standardpreis. Bei einem vollständig durch Preisfenster abgedeckten Tag zählt ein
nirgends wirksamer Standardpreis nicht mit. Ohne abweichende Preisstufen ist
der gesamte Tag Niedertarif; SOC-Grenzen und Monatsauswahl gelten weiterhin.
Es gibt keine zusätzliche Ladezeitenquelle oder Freigabeoption.

Für den dynamischen Tarif muss ein Strompreis-Sensor ausgewählt sein.
Enthält er eine Preisvorschau, muss diese auch den aktuellen Zeitpunkt
abdecken. Fehlerhafte oder fehlende Preise werden als unbekannt behandelt.
Beim Laden und Entladen gilt der Preis des zu diesem Zeitpunkt aktiven
Tarifs. Ein Messintervall über einen Preis- oder Tarifwechsel wird zeitanteilig
aufgeteilt: Netzladung kostet den Bezugspreis, PV-Ladung die entgangene
Einspeisevergütung und Entladung spart den jeweiligen Bezugspreis. Die
Energie wird innerhalb des kurzen Messintervalls gleichmäßig verteilt;
bereits verbuchte Beträge werden nicht neu berechnet.

Auch die HA-Entitäten für aktuelle Bezugspreise, Einspeisevergütung,
Preisgrenze und Neutralpreis verwenden ct/kWh. Gespeicherte Preisgrenzen und
vorhandene Preisstatistiken werden beim Update automatisch umgerechnet.
Eigene Automationen, die Preisgrenze oder Neutralpreis mit `number.set_value`
setzen, müssen Centwerte übergeben, beispielsweise `32` für 32 ct/kWh.

### Wirtschaftlichkeitsbilanz

Die Rechnung berücksichtigt gemessene Energie und den Preis zum jeweiligen
Lade- oder Entladezeitpunkt:

```
Netto-Ersparnis = vermiedene Netzbezugskosten
                 − Kosten der Netzladung
                 − entgangene Einspeisevergütung für PV-Ladung
```

PV-Strom kostet hier die Vergütung, die du durch Einspeisen erhalten hättest.
Ladeverluste und noch nicht verbrauchte Ladung drücken das Ergebnis.
**Die Netto-Ersparnis kann sinken und negativ werden.**

Die Bilanz beginnt mit der ersten Tarifaktivierung. Bereits vorhandene
Batterieenergie wird dabei mit 0 EUR angesetzt. Monatliche Grundgebühren,
Finanzierung, Wartung und Batteriealterung fließen nicht in die Rechnung ein.

### Ersparnisübersicht

![Amortisation mit Netto-Ersparnis, Tarifplan und frei wählbarem Zeitraum](docs/images/vue-ersparnis-desktop-light-de.png)

Der Tab **Amortisation** zeigt die Netto-Ersparnis für den laufenden Tag,
die Woche, den Monat und das Jahr. Unter **Freier Zeitraum** kannst du
Start- und Enddatum wählen; **Zeitraum anzeigen** lädt Ergebnis und
Balkendiagramm für diese vollständigen Tage.

Diese Auswertungen benötigen Home Assistants Recorder-Langzeitstatistik
der **Netto-Ersparnis**. Ohne Aufzeichnung bleiben Werte und Diagramm leer
oder nicht verfügbar. Ein Ergebnis von 0 € ist dagegen eine berechnete Null.
Zeiträume können gespeicherte Historie aus mehreren Bilanzabschnitten
umfassen, auch über einen manuellen Bilanzneustart hinweg.

### ROI und Amortisationsstand

Hinterlege unter **Konfigurieren** die **Investitionskosten**, um Fortschritt,
ROI und **Restbetrag bis Amortisation** zu sehen. ROI setzt die Netto-Ersparnis
ins Verhältnis zur Investition und kann über 100 % liegen. Der
Fortschrittsbalken bleibt zwischen 0 und 100 %.

Lief die Anlage bereits vorher, kannst du **Bereits erwirtschafteter Ertrag**
ergänzen. Dieser Betrag zählt zum Amortisationsstand, aber nicht zur
aufgezeichneten Netto-Ersparnis oder zu den Kalenderauswertungen.
Ein zukünftiges Amortisationsdatum wird nicht hochgerechnet.

### Datenqualität, Diagnose und Bilanzneustart

**Wirtschaftlichkeit Status** weist auf fehlende Preise, unbekannte
Energieherkunft, teilweise Preisabdeckung oder einen Speicherfehler hin.
Ohne aktivierten Tarif bleiben Geldwerte unbekannt. Nicht bewertbare
Energiemengen werden erfasst, aber später nicht rückwirkend bepreist.

Über **Entwicklertools → Aktionen → Wirtschaftlichkeitsbilanz neu starten**
(`sax_power.restart_economics_accounting`) kannst du nach einer falschen
Tarifeinstellung neu beginnen. Dafür ist **Bestätigen: wahr** nötig.
**Dabei werden die bisherigen Geldsummen, Tagesbilanzen und
Preisabdeckungszähler zurückgesetzt.** Energie- und Herkunftszähler bleiben
erhalten; eine rückwirkende Neuberechnung findet nicht statt.

Die Integration sichert die Amortisationsbilanz alle **zehn Minuten** in
`.storage/sax_power.economics.<entry_id>.backup`. Diese eine Backup-Datei wird
jeweils ersetzt; es entsteht keine Historie. Gesichert wird der zuletzt
bestätigte Bilanzstand. Das erste Backup entsteht nach zehn Minuten Betrieb.

Ist die Hauptdatei beim Laden beschädigt oder fehlt sie, stellt die Integration
den letzten gültigen Backup-Stand automatisch wieder her und rechnet weiter.
Beträge seit diesem Stand können dabei verloren gehen. Ohne gültiges Backup
beginnt automatisch eine neue Bilanz; beschädigte Originaldateien bleiben als
Korrupt-Backup erhalten. Auch Speicherfehler halten die laufende Rechnung
nicht an: fehlgeschlagene Speicherungen werden erneut versucht.
Tarifeinstellungen, Investitionskosten und die Recorder-Zeitraumstatistik sind
nicht Bestandteil dieser Bilanzsicherung. Ein manueller Bilanzneustart ersetzt
auch das Backup, damit alte Beträge nicht wiederhergestellt werden.

## Herkunft der Ladeenergie

**Geladene Energie aus dem Netz** und **Geladene Energie aus PV** teilen die
Ladung rechnerisch nach ihrer Herkunft auf. Grundlage sind Ladeleistung und
Netzleistung am Hausanschluss. Das ist eine Schätzung: Gleichzeitiger
Hausverbrauch lässt sich damit nicht eindeutig von Batterieladung trennen.

Fehlt die Netzleistung, zählt die betreffende Ladung im öffentlichen Zähler
vorsorglich als Netzladung. Die Geldbilanz behandelt sie jedoch als
unbepreist; ihre spätere Entladung erzeugt keinen angenommenen Geldvorteil.

Die Herkunftszählung startet bei ihrer ersten Einrichtung bei 0 kWh.
Gesamtenergie, Herkunftszählung und Geldbilanz können unterschiedliche
Startzeitpunkte haben. Vergleiche deshalb nur Werte aus demselben Zeitraum.

## Energy-Dashboard

Unter **Einstellungen → Dashboards → Energie** ordnest du die Sensoren so zu:

| Bereich | Verwendung | SAX-Power-Sensor |
| --- | --- | --- |
| Batteriesysteme | In den Speicher geladen | Geladene Energie (gesamt) |
| Batteriesysteme | Aus dem Speicher entladen | Entladene Energie (gesamt) |
| Stromnetz | Netzverbrauch | Netzbezug gesamt |
| Stromnetz | Rückspeisung | Netzeinspeisung gesamt |

Die Netzzähler erfassen den gesamten Hausanschluss einschließlich direktem
Hausverbrauch. Sie schätzen Energie aus den gemessenen Leistungen und
pausieren bei ungültigen Werten oder Messlücken von mehr als vier Sekunden.
Ausfälle und Zeiten mit ausgeschaltetem Home Assistant werden nicht
nachberechnet. Die Zähler beginnen bei ihrer ersten Einrichtung bei 0 kWh
und behalten ihre Stände über Neustarts hinweg.

## Aktionen für Automationen

Alle Aktionen findest du unter **Entwicklertools → Aktionen**. Wähle dort
das SAX-Power-Gerät; Home Assistant erklärt die verfügbaren Eingabefelder.

| Aktion | Zweck |
| --- | --- |
| `sax_power.set_timed_charge_window` | Start und Ende der Netzladung gemeinsam setzen |
| `sax_power.set_grid_serving_window` | Start und Ende der PV-Ladepause gemeinsam setzen |
| `sax_power.refresh_price_plan` | Ladeplan mit aktuellen Preisen neu berechnen |
| `sax_power.set_price_charge_enabled` | Preisoptimiertes Laden schalten |
| `sax_power.start_grid_charge` | Manuelle Netzladung starten oder deren Sollwert ändern |
| `sax_power.stop_grid_charge` | Manuelle Netzladung beenden |

Die manuelle Netzladung verlangt einen ganzzahligen Sollwert von
**−32768 bis −1 W** und bleibt bis zum Stoppen angefordert. Sie hat Vorrang
vor den Ladeautomatiken; **Max. SOC** gilt weiterhin. Für den normalen
Automatikbetrieb brauchst du die manuellen Start-/Stopp-Aktionen nicht.
Eine manuelle Entladung wird nicht unterstützt.

## Diagnose und Fehlersuche

Zeigt das Dashboard nach einem Update noch die frühere Oberfläche, prüfe
**Einstellungen → System → Reparaturen**. Folge dem Hinweis für SAX Power
und lade die Home-Assistant-Seite anschließend vollständig neu.

| Problem | Das kannst du prüfen |
| --- | --- |
| Keine Verbindung | IP-Adresse, Port und Erreichbarkeit im lokalen Netzwerk |
| Modbus-Fehler | Slave-IDs; Standard: Basic 64, SunSpec 100 |
| „No response received“ oder „Sollwertsequenzen ausgesetzt“ | Nur ein Modbus-Client gleichzeitig am Speicher, LAN statt WLAN, Gateway-Firmware; Details unten |
| Viele Detailwerte unbekannt | SunSpec-Verbindung und Firmwarestand |
| Netzladung startet nicht | Schalter, Zeitfenster, Monate, Startschwelle und Netzladeziel |
| Keine Preisdaten | Strompreis-Sensor, Vorschauattribut und Preis-Einheit unter **Konfigurieren** |
| Zeitangabe wurde geleert | Überschneidung zwischen Netzladung und PV-Ladepause |
| PV-Leistung dauerhaft 0 W | Unterstützung durch den verwendeten Smart Meter |

Unter **Einstellungen → Geräte & Dienste → SAX Power Home → Diagnose
herunterladen** erhältst du eine Datei für die Fehlersuche. Die IP-Adresse
wird darin unkenntlich gemacht.

<details>
<summary>Speicher antwortet zeitweise nicht („No response received“)</summary>

Antwortet der Speicher nicht, setzt die Integration den Steuermodus auf die
SmartMeter-Nullregelung zurück und startet für 30 Sekunden keine neue
Netzladung oder Sperre. Jeder weitere Fehler verdoppelt die Pause bis
höchstens 5 Minuten. Die Rückkehr in die Nullregelung wird währenddessen
weiter versucht. Das Gerät fällt zusätzlich nach seinem eigenen Timeout
selbst zurück.

- Nur ein Programm sollte per Modbus TCP mit dem Speicher sprechen (z. B.
  nicht zusätzlich evcc, ioBroker oder eine zweite Home-Assistant-Instanz).
- Eine kabelgebundene Verbindung und aktuelle Gateway-Firmware verwenden.
- Für ein aussagekräftiges Protokoll in `configuration.yaml` unter
  `logger:` → `logs:` die Einträge `pymodbus: debug` und
  `custom_components.sax_power: debug` setzen.
- Der Diagnose-Download zeigt unter `writer` die Felder
  `communication_failures` und `communication_backoff_s`.

</details>

<details>
<summary>Alte Ausreißer in Energiezählern korrigieren</summary>

Seit Version 2.0.3 werden ungültige SunSpec-Skalierungen abgefangen. Bereits
gespeicherte Ausreißer aus
[Issue #194](https://github.com/dr-dimitri/sax-ha/issues/194) verschwinden
durch ein Update allerdings nicht.

1. Home Assistant stoppen und das Konfigurationsverzeichnis sichern.
   Einen korrekten Energie-Store aus dem Backup wiederherstellen oder in
   `.storage/sax_power.energy.<entry_id>` unter `data` die betroffenen
   Zähler auf bekannte korrekte Werte setzen: `charged_kwh`,
   `discharged_kwh`, `grid_charged_kwh`, `pv_charged_kwh` und gegebenenfalls
   `grid_imported_kwh` / `grid_exported_kwh`. Ein Neustart bei 0 verwirft
   die bisherige Summe. Die Datei nicht einfach löschen, sonst können alte
   Zustände erneut eingelesen werden. Struktur und übrige Felder erhalten.
2. Home Assistant starten. Bei einer betroffenen laufenden Geldbilanz
   `sax_power.restart_economics_accounting` mit dem Gerät und
   `confirm: true` aufrufen. Das löscht ihre bisherigen Summen und
   Tagesbilanzen, nicht die Energiezähler.
3. Bereits aufgezeichnete Ausreißer zusätzlich in den Home-Assistant-
   Statistikwerkzeugen korrigieren. Eine Store-Korrektur ändert die
   Langzeitstatistik nicht.

</details>

## Bekannte Einschränkungen

- Erweiterte Messwerte und Ladefunktionen benötigen **SunSpec**. Die
  grundlegenden Messwerte bleiben bei einem SunSpec-Ausfall verfügbar.
- **Relativ** und **Smart** brauchen zukünftige Strompreise. Ein Sensor mit
  ausschließlich aktuellem Preis reicht für **Absoluter Preis**.
- **Smart** benötigt für die Bedarfsrechnung gültige Speicherwerte. Fehlen
  Kapazität, Ladezustand oder Ladeleistung, arbeitet die Strategie wie
  **Relativ**. Eine PV-Prognose ermöglicht die Berücksichtigung des erwarteten
  Sonnenstroms.

## Hilfe und Entwicklung

Fehler gefunden oder eine Idee? Erstelle ein
[GitHub-Issue](https://github.com/dr-dimitri/sax-ha/issues). Hilfreich sind
deine Home-Assistant-Version, Speicher-Firmware, eine kurze Beschreibung
und möglichst die Diagnosedatei.

Für Mitwirkende:

- [DEVELOPMENT.md](DEVELOPMENT.md): Architektur, Entwicklung und Tests
- [anforderung.yaml](anforderung.yaml): genaue Funktionsanforderungen
- [Dashboard-Prüfübersicht](docs/vue-dashboard-parity.md): Datenquellen,
  Tests und bekannte Grenzen
- [AGENTS.md](AGENTS.md): Arbeitsregeln für Coding-Agenten
