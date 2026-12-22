# POWERBOUND – Das Reich der Zehnerpotenzen

Rundenbasiertes Lernabenteuer zu Zehnerpotenzen für die 9. Klasse (Mittelschule Bayern, M-Zweig). Stand: Etappe 3 von 3.

## Inhalt dieser Etappe
Vier Figuren und fünf Gebiete, die mit jeder Ebene wechseln: Katakomben, Kristallminen, verwunschener Wald, Lavazitadelle, Tempel der Unendlichkeit. Danach geht es mit stärkeren Gegnern von vorn weiter. Jede Ebene ist eine zusammenhängende, jedes Mal andere Karte mit Gängen, Geheimkammern, Truhen, Heilquelle, Laden, Bewohnern und (außer bei „Kurz“) einem Runenrätsel. Es gibt 24 Gegner, fünf Mini-Bosse und fünf Bosse. Pflicht sind nur Mini-Boss (Schlüssel) und Boss, jeder weitere Sieg erhöht die Stärke. Waffe, Rüstung und Amulett: je sieben Stücke in fünf Seltenheiten. Sieben Themen in vier Stufen wie in den Merkblättern, ohne Potenzgesetze. Jedes Gebiet hat Schwerpunktthemen. Falsche Antworten kosten keine Lebenspunkte.

**Geschichte:** Der Nullfürst zerbricht den Zahlenkristall. Prolog, fünf Kapitel, ein eigener Auftritt für jeden Boss und Mini-Boss, Finale nach Ebene 5 und Epilog. Alle Szenen laufen in der Spielgrafik (`js/regie.js`), lassen sich überspringen, in den Einstellungen abschalten und im Sammelbuch noch einmal ansehen. Texte: `js/story.js`.

**Extras:** acht Aufträge der Bewohner, 24 Fundstücke, 26 Erfolge, 66 Witze, Gegnerverzeichnis und das geheime Lehrerzimmer (nach drei verschiedenen Aufträgen oder mit dem WLAN-Schlüssel).

**Ton:** standardmäßig aus. 14 eigens komponierte Stücke in `musik/` (MP3, zusammen etwa 11 MB, werden nur bei eingeschaltetem Ton und einzeln geladen). Das Leitthema beginnt mit dem Sprung um eine Dezime, also zehn Töne. Effekte entstehen im Browser (`js/ton.js`).

**Link für die Klasse:** `?themen=…&stufe=…&laenge=…&tempo=0/1&szenen=0/1`, fertig zusammengestellt unter „Für Lehrkräfte“.

**Tempo-Bonus:** Schnelle richtige Antworten bringen Extras, ein abgelaufenes Zeitfenster hat keine Nachteile. Das Fenster passt sich dem eigenen Tempo an und lässt sich abschalten.

**Code:** 32 Zeichen mit Prüfsumme. Enthält Figur, Stärke, Ausrüstung, Funde, Taler, Aussehen, Ebene, Erfahrung und Schwierigkeitsstufen, aber keine Lernübersicht und nichts Persönliches. Er wird nur auf dem Gerät erzeugt und gelesen. Wer den Aufbau kennt, kann Codes selbst herstellen.

## Starten
Den Ordner auf einen Webserver legen (z. B. GitHub Pages) und `index.html` öffnen. Ein Doppelklick auf die Datei reicht nicht, weil Browser dann keine Module laden. Lokal: `python3 -m http.server`.

## Link mit Voreinstellung
`index.html?themen=zp,neg&stufe=0&laenge=kurz`
- `themen`: zp, neg, gross, klein, vors, norm, echt
- `stufe`: 0 automatisch, 1 Grundlagen, 2 Standard, 3 Fortgeschritten, 4 Meister
- `laenge`: kurz, regulaer, stunde, frei
- `tempo`: 1 mit Tempo-Bonus, 0 ohne

## Aufbau
`js/mathe.js` Aufgaben und Prüfung, `js/kampf.js` Kampfregeln, `js/daten.js` Figuren, Gegner und Texte, `js/karte.js` Ebenen, Wege und Sicht, `js/laden.js` Aussehen, Preise, Code und Zeitfenster, `js/lernen.js` Lernstand, `js/szene.js` 3D, `js/mensch.js` Figurenwerkstatt (Helden, Bewohner, Bosse als Rezepte), `js/spiel.js` Ablauf und Oberfläche. Neue Aufgabenarten kommen nur in `mathe.js`.

## Tests
`node tests/mathe.test.mjs`, `node tests/karte.test.mjs`, `node tests/laden.test.mjs`, `node tests/balance.test.mjs`

## Datenschutz
Kein Konto, keine Namen, keine Cookies, keine Statistik, keine fremden Server. Im `localStorage` des Geräts liegen Level, Spielstand, Einstellungen, Aufgabenzahlen je Thema und das übliche Rechentempo, löschbar unter Einstellungen. Wer die Seite bereitstellt, verarbeitet beim Aufruf technische Daten wie die IP-Adresse (bei GitHub Pages: GitHub). Ob das für die eigene Schule passt, muss dort geprüft werden.

## Nicht geprüft
Echte iPads, das Schulnetz und die tatsächliche Spieldauer mit einer Klasse.

## Quellen
3D-Modelle und Mauertexturen, alle CC0: Quaternius (Universal Base Characters, Modular Character Outfits – Fantasy, Universal Animation Library 1 und 2, Medieval Weapons, Animated Monster Pack, Medieval Village MegaKit, Stylized Nature MegaKit, Ultimate RPG Items). Rüstungen, Roben, Umhänge, Skelett und Boss-Ausrüstung, Golems, Würfel, Spinne, Krake, Hydra und weitere Gegner, Hüte und die Bodentexturen: selbst erstellt. Esel: eigenes Modell. 3D-Bibliothek: three.js (MIT, siehe `lib/three-LICENSE.txt`). Musik: eigene Kompositionen, eingespielt mit der Instrumentensammlung MuseScore General (MIT-Lizenz, © S. Christian Collins, Frank Wen, Michael Cowgill und weitere). Schriften: Cinzel und Source Sans 3 (SIL Open Font License, siehe `schrift/`).
