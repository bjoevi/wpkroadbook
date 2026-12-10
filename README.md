# Roadbook Weihnachtspäckchenkonvoi

Webanwendung zum Planen der Hinreise eines Hilfskonvois mit Pkw, Lkw und Reisebussen:

- **Planung:** Start, Ziel und frei gewählte Stopps (Pause / Fahrerwechsel, Tankstopp, Zwischenhalt, Hinweis wie Grenze oder GO-Box), Suche nach Ort, Straße und Rastplatz, Lkw-Route über OpenStreetMap, Kartenausschnitte, Fahrzeuge mit Rufname, Kennzeichen und Besatzung, Ansprechpartner, Infoseiten
- **Roadbook:** Zeitplan mit Ankunft und Abfahrt, Hinweis zur Fahrerkarte (Lkw), PDF mit Etappen-Seiten, Detailkarten, ausfüllbarem Tankprotokoll (auch am Smartphone oder Tablet) und Notizseite
- **Päckchen zählen:** Ladeliste (Excel/CSV) einlesen, Abgaben erfassen, Restbestand je Geschlecht und Altersgruppe, Ladeplan je Auflieger (13,60 m, 33 Palettenstellplätze) mit verfügbaren Päckchen je Stellplatz

Alle Felder sind beim ersten Öffnen leer. Leere Zahlenfelder rechnen mit den grau angezeigten Standardwerten (z. B. Lkw-Schnitt 70 km/h, Pause 30 Minuten). Vorlagen für Infoseiten lassen sich per Knopfdruck einfügen.

- **Übernachtungen:** Unterkünfte mit Adresse, Zeitraum, Karte, dazu die Zimmereinteilung (Doppelzimmer, Einzelzimmer gegen Aufpreis); erscheint im Roadbook und im PDF
- **Übersicht für Fahrzeugführende:** Die einseitige WPK-Übersicht (Regeln, Funkdisziplin, Fahrzeugcheck, Notfallverhalten) wird auf Wunsch ins Roadbook-PDF übernommen
- **Mitfahrerliste und Tour:** Nach Wahl von Region und Tour trägt das Tool Anzahl und Kennzeichen der Fahrzeuge aus der WPK-Mitfahrerliste ein. Tourleitung, Fahrer und Besatzung trägt jede Tour selbst ein. Die Liste liegt in der Tabelle `vorlagen` der Datenbank. Wie sie im frei nutzbaren Tool erreichbar wird, wird noch festgelegt; bis dahin werden Fahrzeuge von Hand eingetragen. Unterkünfte werden je Region bzw. Tour angelegt und nur dort angezeigt.
- **Mitfahrerbeiträge:** In der Planung trägt jede Tour ihre Mitfahrer selbst ein (je Region und Tour getrennt), hakt ab, wer bezahlt hat (Standard 150 Euro, änderbar), mit Datum und Bemerkung, und kann Einträge wieder löschen. Bezahlte Beiträge erscheinen in der Abrechnung automatisch als Einnahme (negative Position, Namensliste als PDF-Anlage). Nicht im Roadbook-PDF.
- **Einladen:** Das Tool ist ohne Anmeldung nutzbar, alles bleibt zunächst im eigenen Browser. Über „Einladen“ oben entsteht ein Link (WhatsApp, SMS, E-Mail). Wer ihn öffnet, arbeitet live mit an Planung, Päckchen-Abgaben, Tankprotokoll und Abrechnung samt Belegen. Nur wer eingeladen hat, kann den Link anzeigen und das Teilen beenden. Inhalte und Belege werden im Browser verschlüsselt; der Schlüssel steckt nur im Link.
- **Deckblatt:** Der PDF-Export beginnt automatisch mit einem Deckblatt „Roadbook“ und der gewählten Region (Albanien, Bulgarien, Moldawien, Rumänien Ost, Rumänien West) vor einer passenden Hintergrundgrafik; optional ein eigenes Titelbild
- **Tankprotokoll (im Bereich Abrechnung):** Tankeinträge je Fahrzeug, auch von unterwegs am Handy; bei einer Einladung für alle Beteiligten sichtbar
- **Abrechnung:** Auslagenerstattung mit Positionen, Währungsumrechnung, Vorschuss und Auszahlungsbetrag; Belege per Handykamera fotografieren oder als Bild/PDF importieren und einer Position zuordnen; Export als PDF (Belege als Anlage hinten angehängt) oder als Excel-Datei im Format der Abrechnungsvorlage. Die Abrechnung samt Belegen bleibt im eigenen Browser und wird nur bei einer Einladung (verschlüsselt) geteilt.

Mehrere Personen arbeiten per Einladungslink gleichzeitig an derselben Planung. Änderungen erscheinen bei allen sofort.

## Inhalt des Repositorys

| Datei | Zweck |
|---|---|
| `index.html` | Die komplette Anwendung |
| `config.js` | Verbindung zur Datenbank (Supabase-Adresse und öffentlicher Schlüssel) |
| `supabase/einrichtung.sql` | Richtet Tabellen, Zugriffsregeln und Echtzeit in Supabase ein |
| `supabase/update-einladung.sql` | Ergänzt die Ablage für Einladungslinks (verschlüsselt, ohne Anmeldung) |
| `.nojekyll` | Sorgt dafür, dass GitHub Pages die Dateien unverändert ausliefert |

Im Repository liegen **keine Konvoidaten**. Geteilte Planungen liegen nur verschlüsselt in der Datenbank.

---

## Einrichtung (einmalig, ca. 30 Minuten)

### 1. Datenbank bei Supabase anlegen

1. Kostenloses Konto auf [supabase.com](https://supabase.com) anlegen.
2. **New project** anlegen. Als Region **Central EU (Frankfurt)** wählen. Das Datenbank-Passwort sicher aufbewahren (wird für das Roadbook nicht gebraucht).
3. Links **SQL Editor** öffnen, nacheinander den Inhalt von `supabase/einrichtung.sql`, `supabase/update-dezember-2026.sql` und `supabase/update-einladung.sql` einfügen und jeweils mit **Run** ausführen.
4. **Authentication → Sign In / Providers:** „Allow new users to sign up“ **ausschalten**. Anmeldekonten braucht das Roadbook nicht.
5. **Project Settings → API Keys:** die **Project URL** und den **Publishable key** (beginnt mit `sb_publishable_`, alternativ der „anon public“ key) kopieren.
   Den *secret* bzw. *service_role* key niemals verwenden.

### 2. Auf GitHub veröffentlichen

1. Auf GitHub ein neues Repository anlegen, z. B. `roadbook`. Es darf öffentlich sein.
2. Alle Dateien dieses Ordners hochladen („Add file → Upload files“), auch den Ordner `supabase`.
3. `config.js` im Repository öffnen (Stift-Symbol) und die Werte eintragen:
   ```js
   window.ROADBOOK_CONFIG = {
     supabaseUrl: "https://deinprojekt.supabase.co",
     supabaseAnonKey: "sb_publishable_..."
   };
   ```
   Passwörter oder geheime Schlüssel gehören nicht in diese Datei.
4. **Settings → Pages:** unter „Build and deployment“ als Quelle **Deploy from a branch**, Branch **main**, Ordner **/(root)** wählen und speichern.
   Nach ein bis zwei Minuten ist das Roadbook unter `https://<dein-github-name>.github.io/roadbook/` erreichbar.

### 3. Ausprobieren

Adresse öffnen und planen. Oben auf **Einladen** tippen, Namen eintragen, Link per WhatsApp, SMS oder E-Mail verschicken. Die eingeladene Person öffnet den Link, trägt ihren Namen ein und tippt auf **Mitmachen**.

---

## Einladen, Verlassen, Beenden

| Wer | Knopf oben | Wirkung |
|---|---|---|
| Ohne Einladung | **Einladen** | Teilt den aktuellen Stand (Planung, Abgaben, Tankprotokoll, Abrechnung mit Belegen) und erzeugt den Link |
| Wer eingeladen hat | **Einladungslink** | Zeigt den Link erneut an |
| Wer eingeladen hat | **Teilen beenden** | Löscht die gemeinsamen Daten auf dem Server. Der Stand bleibt im eigenen Browser, inklusive der Belege der anderen |
| Eingeladene | **Verlassen** | Zurück zur eigenen Planung im Browser. Die gemeinsame Planung läuft für die anderen weiter |

- Eingeladene sehen keinen Einladen-Knopf. Wer den Link hat, kommt aber hinein. Ihn deshalb nur gezielt weitergeben.
- Die eigene Planung von Eingeladenen bleibt unangetastet und kommt beim Verlassen zurück.
- Der Link funktioniert auf jedem Gerät. „Einladungslink“ und „Teilen beenden“ gibt es nur auf dem Gerät, auf dem eingeladen wurde.

## So funktioniert die Zusammenarbeit

- Die Planung ist in Bereiche aufgeteilt (Konvoi, Strecke, Route, Fahrzeuge, Ladeliste und Ladeplan, jede Abgabe einzeln, jede Abrechnungsposition und jeder Beleg einzeln). Wer an verschiedenen Bereichen arbeitet, kommt sich nicht in die Quere.
- Ändern zwei Personen **denselben** Bereich im selben Moment, gewinnt die erste Speicherung. Die zweite Person bekommt einen Hinweis und sieht den neuen Stand.
- Ohne Internet bleiben Änderungen im Browser und werden gespeichert, sobald die Verbindung zurück ist (Statusleiste oben).
- Karten werden in jedem Browser selbst erzeugt und nicht in der Datenbank gespeichert.

## Ohne Datenbank nutzen

Bleiben in `config.js` beide Werte leer, funktioniert alles außer dem Einladen. Die Daten liegen dann nur im jeweiligen Browser und lassen sich über „Daten sichern und übertragen“ weitergeben.

## Aktualisieren

Neue Version: `index.html` im Repository ersetzen. `config.js` bleibt unverändert. Die Daten in Supabase bleiben erhalten.

## Datenschutz

- Gespeichert werden personenbezogene Daten der Teilnehmenden (Namen, Telefonnummern, Kennzeichen, bei der Abrechnung auch IBAN und Belege). Ohne Einladung bleiben sie im Browser. Bei einer Einladung liegen sie verschlüsselt in Supabase; ohne den Link kann sie niemand lesen, auch nicht Supabase oder die Administration. Nur so viel eintragen, wie für den Konvoi nötig ist.
- Projekt-Region Frankfurt wählen. Den Auftragsverarbeitungsvertrag (DPA) stellt Supabase im Dashboard bzw. auf seiner Website bereit; für Vereine und gGmbHs sollte er abgeschlossen werden.
- Ortssuche, Routen und Kartenkacheln werden direkt aus dem Browser bei OpenStreetMap-Diensten abgefragt. Dabei werden Suchbegriffe und Kartenausschnitte, aber keine Teilnehmerdaten übertragen.
- Die Teilnehmenden sollten wissen, dass ihre Daten im Roadbook gespeichert werden.

## Genutzte Dienste und faire Nutzung

| Dienst | Wofür | Hinweis |
|---|---|---|
| Supabase (Free Plan) | Geteilte Planungen (verschlüsselt), Echtzeit | Kostenlose Projekte werden nach etwa einer Woche ohne Nutzung pausiert und lassen sich im Dashboard mit einem Klick fortsetzen |
| Nominatim (OpenStreetMap) und Photon (komoot, OpenStreetMap-Daten) | Suche nach Ort, Straße, Rastplatz | höchstens eine Suche pro Sekunde |
| Overpass API (OpenStreetMap) | „Rastplätze in der Nähe“ | wird nur auf Knopfdruck abgefragt |
| Valhalla (FOSSGIS) | Lkw-Route | Ersatzweise OSRM-Demoserver (Pkw-Route, wird angezeigt) |
| OpenStreetMap (tile.openstreetmap.org, ersatzweise tile.openstreetmap.de) | Kartenkacheln | Quellenangabe steht auf jeder Karte und im PDF |

Die Dienste sind für gelegentliche Nutzung gedacht. Für ein Konvoi-Team ist das unproblematisch.

## Kontakt

Roadbook-Tool erstellt von **Björn Schirmer**.
Rückfragen und Verbesserungswünsche: bjoern.schirmer@wpk-ggmbh.de · 0173-7600974


## Supabase vor dem Pausieren schützen

Kostenlose Supabase-Projekte werden nach etwa 7 Tagen ohne Aktivität pausiert. Die Daten bleiben erhalten; im Supabase-Dashboard lässt sich das Projekt mit „Restore project“ wieder starten. Damit das gar nicht erst passiert, liegt im Repository die Datei `.github/workflows/supabase-wachhalten.yml`. Sie ruft jeden Tag die Funktion `ping()` der Datenbank auf (angelegt durch `supabase/update-dezember-2026.sql`). Voraussetzung: In `config.js` sind `supabaseUrl` und `supabaseAnonKey` eingetragen. Unter „Actions“ lässt sie sich auch von Hand starten („Run workflow“). GitHub schaltet zeitgesteuerte Abläufe ab, wenn im Repository 60 Tage lang nichts geändert wurde; dann einfach unter „Actions“ wieder aktivieren.
