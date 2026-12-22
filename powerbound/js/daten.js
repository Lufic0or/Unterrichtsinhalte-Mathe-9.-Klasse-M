// Figuren, Gegner, Verbesserungen und Texte
export const HELDEN = {
  prof: { name: 'Professor Dr. Zahlenknoten', kurz: 'Prof. Zahlenknoten', klasse: 'Runenmagier', farbe: '#7ea2ff', leben: 85, angriff: 65, vert: 45, magie: 100,
    text: 'Zerstreut, brillant und seit 1987 auf der Suche nach seiner Brille. Sie sitzt auf seiner Nase.',
    passiv: ['Geistesblitz', 'Einmal pro Kampf zeigt er dir den ersten Schritt des Lösungswegs.'], spezial: ['Runensturm', 'Sehr starker magischer Angriff.'],
    start: ['Faszinierend! Ein Gegner mit messbarer Boshaftigkeit.', 'Moment, ich hatte dazu mal eine Fußnote.', 'Ah, ein praktisches Beispiel!'], sieg: ['Was zu beweisen war.', 'Das gibt eine Eins mit Nullen. Vielen Nullen.', 'Notieren Sie das bitte.'] },
  ritter: { name: 'Sir Plusminus', kurz: 'Sir Plusminus', klasse: 'Ritter', farbe: '#c5cbd8', leben: 100, angriff: 70, vert: 95, magie: 30,
    text: 'Treu, tapfer und überzeugt, dass man jedes Problem mit einem größeren Schild lösen kann.',
    passiv: ['Eiserne Haltung', 'Verteidigen gibt ihm besonders viel Schutz.'], spezial: ['Schutzschild', 'Schlägt zu und blockt den nächsten Angriff komplett.'],
    start: ['Für Ruhm, Ehre und … wie war das Dritte?', 'Hinter mir seid ihr sicher! Ich passe eh nicht durch die Tür.', 'Plus für uns, minus für dich!'], sieg: ['Ha! Und das ohne Rechenschieber.', 'Der Schild hat nicht mal einen Kratzer. Der Boden schon.', 'Ein positives Ergebnis!'] },
  nova: { name: 'Nova Null', kurz: 'Nova Null', klasse: 'Schattenkämpferin', farbe: '#ef6b6b', leben: 70, angriff: 100, vert: 40, magie: 65,
    text: 'Schnell, leise, trocken. Redet nur, wenn es sich lohnt, und selbst dann nicht immer.',
    passiv: ['Schattenfluss', 'Nach zwei fehlerfreien Lösungen in Folge trifft der nächste Angriff viel härter.'], spezial: ['Schattenhieb', 'Extrem starker Angriff mit beiden Klingen.'],
    start: ['Das wird kurz.', 'Du stehst im Weg.', 'Null Panik.'], sieg: ['Null Problemo. Der war Pflicht.', 'Nächster.', 'Hoch null. Also: eins zu null für mich.'] },
  pixel: { name: 'Pixel Pythagoras', kurz: 'Pixel Pythagoras', klasse: 'Alchemistin und Erfinderin', farbe: '#5cc29a', leben: 80, angriff: 65, vert: 65, magie: 85,
    text: 'Erfindet täglich etwas Neues. Die Hälfte davon explodiert nur ein bisschen.',
    passiv: ['Selbstversuch', 'Jede richtige Lösung heilt ein wenig. Tränke wirken stärker.'], spezial: ['Energietrank', 'Heilt kräftig, füllt Mana auf und trifft den Gegner.'],
    start: ['Keine Sorge, ich habe das schon einmal fast getestet!', 'Bitte Schutzbrille aufsetzen.', 'Was macht ein Pirat am Computer? Er drückt die Enter-Taste!'], sieg: ['Das Experiment war ein Erfolg! Dieses Mal.', 'Notiz an mich: weniger Glitzer.', 'Die Explosion war geplant. Jetzt jedenfalls.'] }
};
// muster: Folge der Gegneraktionen. hit, stark, schild, gift, mana, heil
export const GEGNER = {
  schleim: { name: 'Gallertwürfel', hp: 57, dmg: 13, muster: ['hit', 'gift', 'hit'], text: 'In ihm schwimmt noch die Brotzeit von 1987. Und ihr Besitzer.' },
  geist: { name: 'Schattengeist', hp: 53, dmg: 16, muster: ['hit', 'mana', 'stark'], text: 'Unterrichtete hier vor 10² Jahren. Korrigiert noch immer.' },
  golem: { name: 'Kreidefels-Golem', hp: 75, dmg: 13, muster: ['schild', 'hit', 'hit'], text: 'Zwei Tonnen Stein und kein bisschen Geduld.' },
  waechter: { name: 'Runenwächter', hp: 77, dmg: 14, muster: ['hit', 'schild', 'stark'], text: 'Bewacht diese Tür seit 10³ Jahren. Es kam nie jemand.' },
  skelett: { name: 'Knochen-Klaus aus dem Bio-Saal', hp: 62, dmg: 16, muster: ['hit', 'hit', 'stark'], text: 'Hat sich vom Ständer losgerissen und will Antworten.' },
  magier: { name: 'Heftrand-Wächter', hp: 60, dmg: 14, muster: ['mana', 'hit', 'heil', 'hit'], text: 'Wer über den Rand schreibt, bekommt es mit ihm zu tun.' },
  maus: { name: 'Katakomben-Flattermaus', hp: 50, dmg: 14, muster: ['hit', 'hit', 'gift'], text: 'Hängt rum. Und zwar beruflich.' },
  phantom: { name: 'Das Phantom der unangekündigten Ex', mini: true, hp: 118, dmg: 18, muster: ['hit', 'mana', 'stark', 'hit', 'schild'], text: '„Hefte weg, Blatt raus!“ Nur die Lehrkraft fehlt.' },
  kristallgolem: { name: 'Kristallgolem', hp: 82, dmg: 13, muster: ['schild', 'hit', 'stark'], text: 'Funkelt schön. Haut weniger schön zu.' },
  spinne: { name: 'Kristallspinne', hp: 58, dmg: 14, muster: ['gift', 'hit', 'hit'], text: 'Acht Beine, null Lust auf Besuch.' },
  saeure: { name: 'Säurewürfel', hp: 60, dmg: 13, muster: ['gift', 'hit', 'gift', 'stark'], text: 'pH-Wert: beleidigend.' },
  bergmann: { name: 'Grubengeist Glück-Auf', hp: 62, dmg: 14, muster: ['hit', 'mana', 'stark'], text: 'Macht seit 10² Jahren Überstunden.' },
  waldgeist: { name: 'Waldgeist', hp: 58, dmg: 14, muster: ['mana', 'hit', 'heil', 'hit'], text: 'Sagt nichts. Raschelt aber vorwurfsvoll.' },
  baum: { name: 'Knorriger Baumhirte', hp: 86, dmg: 13, muster: ['heil', 'hit', 'stark'], text: 'Er ist verwurzelt in seiner Meinung.' },
  pilz: { name: 'Pilzling', hp: 54, dmg: 13, muster: ['gift', 'gift', 'hit'], text: 'Ein echter Champignon seiner Klasse.' },
  irrlicht: { name: 'Irrlicht', hp: 48, dmg: 16, muster: ['hit', 'mana', 'hit'], text: 'Führt Wanderer in die Irre. Und Klassenfahrten.' },
  moosgolem: { name: 'Moosgolem', hp: 84, dmg: 13, muster: ['schild', 'heil', 'stark'], text: 'Weich gepolstert. Der Schlag dahinter nicht.' },
  lavagolem: { name: 'Lavagolem', hp: 86, dmg: 14, muster: ['hit', 'schild', 'stark'], text: 'Hat ein hitziges Gemüt.' },
  feuergeist: { name: 'Feuergeist', hp: 56, dmg: 17, muster: ['hit', 'stark', 'hit'], text: 'Brennt für seine Arbeit.' },
  glutritter: { name: 'Glutritter', hp: 74, dmg: 15, muster: ['schild', 'stark', 'hit'], text: 'Eine Rüstung, in der niemand mehr wohnt.' },
  aschemaus: { name: 'Aschefledermaus', hp: 54, dmg: 15, muster: ['hit', 'gift', 'hit'], text: 'Die Flattermaus mit Sonnenbrand.' },
  stern: { name: 'Sternenwächter', hp: 72, dmg: 15, muster: ['schild', 'mana', 'stark'], text: 'Zählt Sterne. Ist gerade bei 10²².' },
  zahlen: { name: 'Zahlenphantom', hp: 60, dmg: 16, muster: ['mana', 'hit', 'mana', 'stark'], text: 'Besteht aus allen Zahlen, die je vergessen wurden.' },
  spiegel: { name: 'Spiegelritter', hp: 76, dmg: 15, muster: ['schild', 'hit', 'hit', 'stark'], text: 'Findet sich selbst großartig.' },
  leere: { name: 'Würfel der Leere', hp: 70, dmg: 15, muster: ['mana', 'gift', 'stark'], text: 'Innen ist nichts. Davon aber viel.' },
  krake: { name: 'Der Kopierer-Krake', mini: true, hp: 122, dmg: 18, muster: ['hit', 'hit', 'schild', 'stark', 'gift'], text: '„Papierstau in Fach 2, 3, 4, 5, 6, 7 und 8.“' },
  hydra: { name: 'Die Hausaufgaben-Hydra', mini: true, hp: 130, dmg: 17, muster: ['hit', 'heil', 'hit', 'stark'], text: 'Erledigst du eine, wachsen zwei neue nach.' },
  drache: { name: 'Runendrache Rechenschuppe', mini: true, hp: 128, dmg: 19, muster: ['stark', 'hit', 'gift', 'hit', 'schild'], text: '„Mein Hort umfasst 10⁶ Taler. Ich zähle täglich nach.“' },
  doppel: { name: 'Dein Schatten', mini: true, hp: 124, dmg: 19, muster: ['hit', 'schild', 'stark', 'mana'], text: 'Kennt jeden deiner Tricks. Rechnet aber schlechter.' },
  stegreif: { name: 'Gräfin Stegreif', boss: true, hp: 250, dmg: 27, muster: ['hit', 'gift', 'stark', 'mana', 'hit'], text: '„Ich komme immer unangekündigt. Das ist mein ganzes Konzept.“', p2: 'Namen auf jedes Blatt! Ein Siegel schützt den Erwartungshorizont!', p3: 'Noch eine Zusatzaufgabe. Ohne Zusatzpunkte!', ende: '„Das war … tadellos vorbereitet“, haucht sie. „Wie unheimlich.“' },
  rotstift: { name: 'General Rotstift', boss: true, hp: 265, dmg: 26, muster: ['schild', 'stark', 'hit', 'hit', 'stark'], text: '„Ich streiche an. Alles. Auch die Überschrift.“', p2: 'Folgefehler! Ein Siegel, damit hier Ordnung herrscht!', p3: 'Ausdruck! Rechtschreibung! Lesbarkeit!', ende: 'Seine Mine ist leer. „Dann schreibe ich eben … ein Lob“, sagt er und weint ein bisschen.' },
  nachsitzen: { name: 'Lord Nachsitzen', boss: true, hp: 255, dmg: 26, muster: ['hit', 'stark', 'gift', 'hit', 'schild'], text: '„Ihr bleibt. Alle. Für immer.“', p2: 'Ein Siegel! Ohne richtige Rechnung kommt hier keiner durch!', p3: 'Jetzt gibt es Hausaufgaben. Für die Ferien!', ende: '„Na gut“, murmelt er. „Dann eben nur eine Pausenaufsicht.“' },
  vertretung: { name: 'Baron Vertretungsstunde', boss: true, hp: 262, dmg: 26, muster: ['stark', 'hit', 'schild', 'hit', 'mana'], text: '„Ich kenne eure Namen nicht. Und ich werde sie nie kennen.“', p2: 'Ruhe! Wir füllen jetzt still ein Arbeitsblatt aus. Ein Siegel, bitte!', p3: 'Ich hole gleich eure richtige Lehrkraft!', ende: '„Moment, in meinem Plan steht … Raum 104?“ Er ist im falschen Gebäude.' },
  formel: { name: 'Erzmagier Formelwirr', boss: true, hp: 250, dmg: 26, muster: ['mana', 'hit', 'stark', 'heil', 'hit'], text: '„Das steht so im Buch. Welches Buch, ist geheim.“', p2: 'Niemand bricht mein Siegel! Es ist mathematisch fast sicher!', p3: 'Dann eben ohne Rechenweg!', ende: '„Ein Vorzeichenfehler“, flüstert er. „Es war immer ein Vorzeichenfehler.“' },
  nullfuerst: { name: 'Der Nullfürst', boss: true, hp: 270, dmg: 26, muster: ['mana', 'stark', 'hit', 'gift', 'hit'], text: '„Ich bin die Null. Und gleich seid ihr es auch.“', p2: 'Rechnet nur! Am Ende bleibt immer nichts!', p3: 'Ich … zähle … NICHT!', ende: 'Er sinkt auf die Knie. Zum ersten Mal sieht er nicht bedrohlich aus. Nur müde.' },
  tasse: { name: 'Verfluchte Kaffeetasse', hp: 58, dmg: 14, muster: ['gift', 'hit', 'hit'], text: 'Sie wurde seit 10² Tagen nicht gespült. Jetzt spült sie zurück.' },
  stapel: { name: 'Mysteriöser Korrekturstapel', hp: 78, dmg: 13, muster: ['schild', 'hit', 'heil', 'stark'], text: 'Er wächst jeden Abend. Niemand legt etwas drauf.' },
  projektor: { name: 'Overhead-Ungeheuer', hp: 62, dmg: 16, muster: ['mana', 'hit', 'stark'], text: '„Kann jemand das Licht ausmachen?“ Bitte nicht.' },
  espresso: { name: 'Espressora 3000', mini: true, hp: 126, dmg: 18, muster: ['gift', 'hit', 'stark', 'hit', 'schild'], text: '„Bitte entkalken. Bitte entkalken. BITTE. ENTKALKEN.“' },
  ferienlos: { name: 'Oberstudienrat Ferienlos', boss: true, hp: 262, dmg: 26, muster: ['hit', 'schild', 'stark', 'heil', 'hit'], text: '„Schüler im Lehrerzimmer? Das gab es seit 10⁴ Tagen nicht!“', p2: 'Ohne Siegel kommt hier niemand an die Kaffeemaschine!', p3: 'Ich rufe eine Konferenz ein! Mit Protokoll!', ende: '„Na schön“, seufzt er und rückt einen Stuhl zurecht. „Milch und Zucker?“' }
};
export const ABSICHT = { hit: ['Angriff', 'schwert'], stark: ['Starker Angriff', 'schwert'], schild: ['Baut einen Schild auf', 'schild'], gift: ['Giftiger Angriff', 'trank'], mana: ['Stiehlt Mana', 'stern'], heil: ['Heilt sich', 'herz'] };
export const VERBESSERUNGEN = [
  { id: 'hp', name: 'Drachenherz', text: '+18 Lebenspunkte', icon: 'herz', art: 'selten', f: h => { h.max += 18; h.hp += 18; } },
  { id: 'atk', name: 'Frisch gespitzter Bleistift', text: '+4 Angriff', icon: 'schwert', art: 'gewöhnlich', f: h => { h.atk += 4; } },
  { id: 'mag', name: 'Kreide des Schicksals', text: '+5 Magie', icon: 'stern', art: 'selten', f: h => { h.mag += 5; } },
  { id: 'def', name: 'Unzerstörbares Geodreieck', text: 'Jeder Treffer macht 2 Schaden weniger', icon: 'schild', art: 'selten', f: h => { h.def += 2; } },
  { id: 'block', name: 'Buchumschlag aus Stahl', text: 'Verteidigen gibt +7 Schild', icon: 'schild', art: 'gewöhnlich', f: h => { h.block += 7; } },
  { id: 'heal', name: 'Apfel vom Pausenhof', text: 'Heilzauber heilt +8', icon: 'herz', art: 'gewöhnlich', f: h => { h.heil += 8; } },
  { id: 'mana', name: 'Kristallsplitter', text: '+2 Mana (Maximum)', icon: 'stern', art: 'ungewöhnlich', f: h => { h.manaMax += 2; h.mana += 2; } },
  { id: 'trank', name: 'Zwei Heiltränke', text: 'Für den Rucksack', sofort: true, icon: 'trank', art: 'gewöhnlich', f: h => { h.traenke += 2; } },
  { id: 'lade', name: 'Glühende Runentafel', text: 'Spezialangriff macht 25 % mehr Schaden', icon: 'blitz', art: 'episch', f: h => { h.spez += .25; } },
  { id: 'sorgfalt', name: 'Der rote Korrekturstift', text: 'Fehlerfreie Lösungen wirken noch stärker', icon: 'blitz', art: 'episch', f: h => { h.sorgfalt += .12; } },
  { id: 'rast', name: 'Glocke der großen Pause', text: 'Heilt dich sofort um die Hälfte', sofort: true, icon: 'herz', art: 'legendär', f: h => { h.hp = Math.min(h.max, h.hp + Math.round(h.max / 2)); } }
];
export const WITZE = [
  'Was sagt die Null zur Acht? Schicker Gürtel!', 'Warum ist das Mathebuch so traurig? Es hat zu viele Probleme.', 'Parallelen haben so viel gemeinsam. Schade, dass sie sich nie treffen.',
  'Ich wollte einen Witz über negative Hochzahlen machen. Aber der wäre unter meinem Niveau.', 'Was ist die Lieblingspflanze eines Mathematikers? Die Quadratwurzel.',
  'Es gibt 10¹ Arten von Menschen: Die einen verstehen Zehnerpotenzen, und die anderen neun habe ich vergessen.', 'Treffen sich zwei Geraden. Sagt die eine: Beim nächsten Mal gibst du einen aus.',
  'Warum dürfen Zahlen nicht ins Schwimmbad? Weil sie ständig hochgestellt werden wollen.', 'Ich kann bis 10⁶ zählen. Ich hatte nur noch nie so lange Pause.', 'Ein Nanometer kommt in eine Bar. Hat aber keiner gesehen.'
];
export const ESEL = {
  hallo: ['I-ah! Also: Hallo. Ich bin der Klassen-Esel. Nein, das ist keine Beleidigung, das ist ein Amt.', 'Ah, Kundschaft! Eselsbrücken, frisch gebaut, garantiert einsturzsicher.'],
  bruecken: { zp: 'Die kleine Zahl oben zählt die Nullen unten.', neg: 'Minus heißt mini, nicht negativ.', gross: 'Große Zahl, Hochzahl plus. Und zähl Sprünge, nicht Nullen!', klein: 'Bei kleinen Zahlen zählst du bis zur ersten Ziffer, die keine 0 ist.', vors: 'Großer Buchstabe, große Einheit. Nur das kleine k tanzt aus der Reihe.', norm: 'Vorzahl kleiner, Hochzahl größer. Wie eine Wippe.', echt: 'Erst schauen: riesig oder winzig? Dann rechnen.' },
  tschuess: 'Immer dem Schwanz nach. Also deinem Weg. Nicht meinem.'
};
export const LOB = ['Richtig!', 'Stimmt!', 'Genau!', 'Sauber gerechnet!', 'Passt!', 'Sehr gut!'];

export const HAENDLER = { name: 'Meister Pausenbrot', hallo: ['Willkommen bei Meister Pausenbrot! Alles frisch, nur die Witze sind von gestern.', 'Kundschaft! Fass ruhig alles an. Außer den Preisen.', 'Ah, ein Gesicht mit Taler in der Tasche. Mein Lieblingsgesicht.'],
  deal: ['Drei Dinge sind sicher: der Tod, die Steuern und mein Rabatt.', 'Du ruinierst mich! Bitte komm bald wieder.', 'So schnell rechnet hier sonst nur meine Kasse.'], keiner: ['Diesmal nicht. Aber die nächste Aufgabe kommt bestimmt.', 'Knapp daneben ist auch vorbei. Der Preis bleibt, die Freundschaft auch.'] };
// Flachwitze für Laden, Esel und Ladebildschirm
export const FLACH = [
  'Ich habe meiner Tochter gesagt, sie soll ihre Fehler umarmen. Sie hat das Matheheft geknuddelt.', 'Papa, kannst du mir bei Mathe helfen? Klar, mein Kind. Sie sitzt gleich da drüben und wartet auf dich.', 'Wie nennt man einen Bumerang, der nicht zurückkommt? Stock.', 'Was ist orange und klingt wie ein Papagei? Eine Karotte.', 'Ich habe einen Witz über Zehnerpotenzen. Der ist zehnmal so gut wie der letzte.',
  'Warum hat die Uhr im Klassenzimmer Hausarrest? Sie ist ständig vorgegangen.', 'Treffen sich zwei Nullen auf dem Oktoberfest. Sagt die eine: Schau mal, der Achter hat sich ein Dirndl angezogen.', 'Was macht eine Wolke mit Juckreiz? Sie fliegt zum Wolkenkratzer.', 'Ich wollte Spiderman anrufen, aber er hatte kein Netz.', 'Was ist weiß und stört beim Frühstück? Eine Lawine.',
  'Wie heißt der Bruder von Elvis? Zwölfis.', 'Was sitzt auf dem Baum und schreit Aha? Ein Uhu mit Sprachfehler.', 'Warum können Geister so schlecht lügen? Weil man durch sie hindurchsieht.', 'Mein Schwert ist wie mein Humor: Es schneidet nicht, aber ich habe es immer dabei.', 'Was sagt ein großer Stift zum kleinen Stift? Wachsmalstift!',
  'Warum ist 6 so nervös? Weil 7, 8, 9.', 'Ich kenne einen Witz über Papier. Der ist aber zum Zerreißen.', 'Der Preis ist heiß? Nein, das ist nur die Lava im Keller.', 'Was ist ein Keks unter einem Baum? Ein schattiges Plätzchen.', 'Geht ein Zyklop zum Augenarzt. Oder heißt das dann Augearzt?', 'Ich habe früher Kalender verkauft. Meine Tage waren gezählt.', 'Warum trägt der Ritter keine Turnschuhe? Er hat Angst vor der Rüstungskontrolle.'
];

// ---------- Fünf Gebiete, sie wechseln mit jeder Ebene ----------
export const GEBIETE = [
  { name: 'Die vergessenen Katakomben', fokus: ['zp', 'gross'], gegner: ['schleim', 'geist', 'golem', 'waechter', 'skelett', 'magier', 'maus'], mini: 'phantom', boss: 'nachsitzen', text: 'Alte Steingänge, Fackeln und Runen. Hier wurde zuletzt vor sehr langer Zeit gelüftet.', wand: ['regal', 'tafel', 'regal', 'kisten', 'gitter', 'ranke'], deko: ['fass', 'fass', 'kisten', 'fels', 'kristall', 'pilze', 'knochen', 'kerzen', 'saeule'], bossdeko: ['saeule', 'knochen', 'fels', 'kerzen'], gaeste: ['kreide', 'schluessel', 'direktor', 'max'] },
  { name: 'Die Kristallminen', fokus: ['gross', 'vors'], gegner: ['kristallgolem', 'spinne', 'saeure', 'bergmann', 'golem'], mini: 'krake', boss: 'vertretung', text: 'Es glitzert, tropft und quietscht. Die Loren fahren seit Jahren von allein.', wand: ['stuetze', 'tafel', 'stuetze', 'kristallwand', 'kisten', 'kristallwand'], deko: ['kristall', 'kristall', 'lore', 'fels', 'kisten', 'fass', 'kristall', 'fels'], bossdeko: ['kristall', 'kristall', 'fels', 'lore'], gaeste: ['volta', 'funke', 'schluessel', 'direktor'] },
  { name: 'Der verwunschene Wald', fokus: ['neg', 'klein'], gegner: ['waldgeist', 'baum', 'pilz', 'irrlicht', 'moosgolem'], mini: 'hydra', boss: 'stegreif', text: 'Nebel, Glühwürmchen und Pilze, die leise tuscheln. Vermutlich über dich.', wand: ['ranke', 'totbaum', 'tafel', 'ranke', 'totbaum', 'farn'], deko: ['farn', 'baum', 'riesenpilz', 'farn', 'fels', 'pilze', 'totbaum', 'riesenpilz'], bossdeko: ['totbaum', 'riesenpilz', 'fels', 'kerzen'], gaeste: ['einsiedel', 'moni', 'kreide', 'max'] },
  { name: 'Die Lavazitadelle', fokus: ['norm', 'klein'], gegner: ['lavagolem', 'feuergeist', 'glutritter', 'aschemaus'], mini: 'drache', boss: 'rotstift', text: 'Heiß, laut und überall Funken. Bitte nichts anfassen, was leuchtet.', wand: ['gitter', 'esse', 'tafel', 'gitter', 'kisten', 'esse'], deko: ['lavabecken', 'fels', 'fass', 'amboss', 'saeule', 'lavabecken', 'knochen', 'feuerschale'], bossdeko: ['feuerschale', 'lavabecken', 'saeule', 'feuerschale'], gaeste: ['funke', 'moni', 'direktor', 'volta'] },
  { name: 'Der Tempel der Unendlichkeit', fokus: ['echt', 'norm', 'vors'], gegner: ['stern', 'zahlen', 'spiegel', 'leere', 'geist'], mini: 'doppel', boss: 'formel', text: 'Schwebende Hallen zwischen den Sternen. Von hier aus sieht jede Hausaufgabe klein aus.', wand: ['portal', 'regal', 'tafel', 'portal', 'regal', 'obelisk'], deko: ['obelisk', 'sternkugel', 'kristall', 'schwebestein', 'saeule', 'kerzen', 'schwebestein'], bossdeko: ['obelisk', 'sternkugel', 'schwebestein', 'saeule'], gaeste: ['einsiedel', 'kreide', 'direktor', 'volta'] },
  { name: 'Das Lehrerzimmer', fokus: ['echt', 'vors'], gegner: ['tasse', 'stapel', 'projektor', 'geist'], mini: 'espresso', boss: 'ferienlos', text: 'Es riecht nach Kaffee, Kopierpapier und Geheimnissen.', wand: ['spind', 'regal', 'tafel', 'kaffee', 'spind', 'regal'], deko: ['schreibtisch', 'schreibtisch', 'kopierer', 'pflanze', 'sofa', 'kartons'], bossdeko: ['schreibtisch', 'pflanze', 'kopierer', 'sofa'], gaeste: ['sekret'] }
];

// ---------- Ausrüstung. Reihenfolge nicht ändern: Die Stelle steckt im Code ----------
export const PLAETZE = { waffe: 'Waffe', ruestung: 'Rüstung', amulett: 'Amulett' };
export const AUSRUESTUNG = {
  waffe: [
    { id: 'zirkel', name: 'Angespitzter Zirkel', art: 'gewöhnlich', text: '+4 Angriff', f: h => { h.atk += 4; } }, { id: 'kreide', name: 'Kreidestab', art: 'gewöhnlich', text: '+5 Magie', f: h => { h.mag += 5; } }, { id: 'lineal', name: 'Runenlineal', art: 'ungewöhnlich', text: '+4 Angriff, +4 Magie', f: h => { h.atk += 4; h.mag += 4; } },
    { id: 'klinge', name: 'Geodreieck-Klinge', art: 'selten', text: '+9 Angriff', f: h => { h.atk += 9; } }, { id: 'feder', name: 'Federkiel der Gelehrten', art: 'selten', text: '+7 Magie, +1 Mana', f: h => { h.mag += 7; h.manaMax++; } }, { id: 'tafel', name: 'Tafelschwert', art: 'episch', text: '+8 Angriff, Angriffe heilen dich um 3', f: h => { h.atk += 8; h.ex.stich = 3; } }, { id: 'zepter', name: 'Zepter der Zehn', art: 'legendär', text: '+9 Angriff, +10 Magie', f: h => { h.atk += 9; h.mag += 10; } } ],
  ruestung: [
    { id: 'pulli', name: 'Kratziger Wollpulli', art: 'gewöhnlich', text: '+15 Leben', f: h => { h.max += 15; } }, { id: 'loesch', name: 'Mantel aus Löschpapier', art: 'ungewöhnlich', text: 'Gift wirkt nicht, +8 Leben', f: h => { h.max += 8; h.ex.giftfest = true; } }, { id: 'klammer', name: 'Kettenhemd aus Büroklammern', art: 'ungewöhnlich', text: 'Jeder Treffer macht 2 Schaden weniger', f: h => { h.def += 2; } },
    { id: 'ranzen', name: 'Schulranzen-Panzer', art: 'selten', text: '+30 Leben', f: h => { h.max += 30; } }, { id: 'reihe', name: 'Umhang der letzten Reihe', art: 'episch', text: 'Der erste Treffer in jedem Kampf geht daneben', f: h => { h.ex.weg = true; } }, { id: 'platte', name: 'Kristallplatte', art: 'episch', text: '3 Schaden weniger, Verteidigen +6 Schild', f: h => { h.def += 3; h.block += 6; } }, { id: 'schuppe', name: 'Drachenschuppen', art: 'legendär', text: '+35 Leben, 3 Schaden weniger', f: h => { h.max += 35; h.def += 3; } } ],
  amulett: [
    { id: 'zucker', name: 'Traubenzucker am Band', art: 'gewöhnlich', text: '+2 Mana', f: h => { h.manaMax += 2; } }, { id: 'muenze', name: 'Glücksmünze', art: 'ungewöhnlich', text: 'Doppelte Taler nach Kämpfen', f: h => { h.ex.gold = true; } }, { id: 'ruhe', name: 'Ring der Ruhe', art: 'ungewöhnlich', text: 'Heilzauber heilt +10', f: h => { h.heil += 10; } },
    { id: 'merk', name: 'Merkblatt-Amulett', art: 'selten', text: 'Einmal pro Kampf ein Geistesblitz: der erste Lösungsschritt', f: h => { h.ex.blitz = true; } }, { id: 'sand', name: 'Gemütliche Sanduhr', art: 'selten', text: 'Dein Zeitfenster ist 30 % länger', f: h => { h.ex.zeit = 1.3; } }, { id: 'spule', name: 'Blitzspule', art: 'episch', text: 'Spezialangriff startet mit 1 Ladung', f: h => { h.ex.lade = 1; } }, { id: 'unend', name: 'Ring der Unendlichkeit', art: 'legendär', text: 'Spezialangriff startet mit 2 Ladungen, +1 Mana', f: h => { h.ex.lade = 2; h.manaMax++; } } ]
};

// ---------- Bewohner ----------
export const GAESTE = {
  kreide: { name: 'Frau Kreidestaub', rolle: 'Bibliothekarin', hallo: ['Wissen ist Macht. Aber eine leserliche Hefteintragung wäre auch schon mal ein Anfang.', 'Psst! Die Bücher schlafen. Das hier hat gerade erst Seite 10¹ geschafft.'], bitte: 'Löse mir eine Aufgabe, dann bekommst du eine Schriftrolle.', knopf: 'Schriftrolle verdienen (1 Aufgabe)', dank: 'Sauber notiert! Die Rolle gibt dir im nächsten Kampf einen Schild von 25.' },
  schluessel: { name: 'Herr Generalschlüssel', rolle: 'Hausmeister', hallo: ['Wer hat hier schon wieder einen Dungeon verwüstet? Das war vor der Pause noch sauber!', 'Ich habe 10² Schlüssel. Und genau einer klemmt immer.'], bitte: 'Hilf mir kurz beim Rechnen, dann zeige ich dir, wo die Wände dünn sind.', knopf: 'Beim Rechnen helfen (1 Aufgabe)', dank: 'Gut gemacht. Ich habe dir alle Truhen und dünnen Wände auf der Karte markiert.' },
  direktor: { name: 'Direktor Dr. Durchblick', rolle: 'Schulleitung', hallo: ['Dieser Dungeon entspricht in keiner Weise unserer Hausordnung.', 'Rennen Sie bitte nicht auf den Gängen. Auch nicht vor Monstern.'], bitte: 'Eine Herausforderung: drei Aufgaben hintereinander. Schaffst du alle im ersten Versuch, bekommst du etwas Besonderes.', knopf: 'Herausforderung annehmen (3 Aufgaben)', dank: 'Bemerkenswert. Das kommt in die Schülerakte. In die gute.', teil: 'Ordentlich! Für jede richtige Aufgabe gibt es Taler.' },
  funke: { name: 'Frau Funke', rolle: 'Schmiedin', hallo: ['Vorsicht, heiß! Das gilt für den Amboss und für meinen Tee.', 'Ich schmiede alles. Außer Pläne, die sind mir zu unkonkret.'], bitte: 'Für 60 Taler und eine Aufgabe schärfe ich deine Waffe. Das bleibt für immer.', knopf: 'Waffe schärfen (60 Taler, 1 Aufgabe)', preis: 60, dank: 'Zack! +4 Angriff. Und bitte nicht am Finger testen.' },
  moni: { name: 'Mensa-Manni', rolle: 'Koch', hallo: ['Heute gibt es Eintopf. Gestern auch. Es ist noch derselbe.', 'Mit leerem Magen rechnet es sich schlecht. Mit vollem auch, aber gemütlicher.'], bitte: 'Rechne mir eine Portionsgröße aus, dann bekommst du den großen Teller.', knopf: 'Rezept berechnen (1 Aufgabe)', dank: 'Lass es dir schmecken! Volle Lebenspunkte und dauerhaft +18 Leben.' },
  max: { name: 'Praktikant Max', rolle: 'Erster Tag', hallo: ['Hi! Weißt du, wo das Lehrerzimmer ist? Ich suche es seit Montag.', 'Ich sollte Kaffee holen. Das war vor drei Ebenen.'], bitte: 'Ich habe hier eine Kiste gefunden und kriege sie nicht auf. Hilfst du mir? Wir teilen!', knopf: 'Kiste knacken (1 Aufgabe)', dank: 'Wow, Taler! Die Hälfte für dich. Also … alles für dich. Ich darf nichts annehmen.' },
  volta: { name: 'Elektra Volta', rolle: 'Erfinderin', hallo: ['Nicht den roten Knopf! Na gut. Jetzt ist es auch egal.', 'Diese Maschine macht aus Kristallen Strom. Und aus Strom Kristalle. Ich bin noch nicht fertig.'], bitte: 'Hilf mir beim Einstellen, dann lade ich dich auf. Tut fast nicht weh.', knopf: 'Maschine einstellen (1 Aufgabe)', dank: 'Bzzzt! Dein Spezialangriff ist voll geladen und dein Mana auch. Dauerhaft +2 Mana.' },
  einsiedel: { name: 'Einsiedler Wurzelbart', rolle: 'Eremit', hallo: ['Ruhe! Ach, du bist es. Ich dachte, es wäre schon wieder die 9b.', 'Ich zog in die Einsamkeit, um nachzudenken. Jetzt habe ich WLAN und denke nie.'], bitte: 'Löse mein Rätsel, dann verrate ich dir, wie man härter im Nehmen wird.', knopf: 'Rätsel lösen (1 Aufgabe)', dank: 'Weise, sehr weise. Verteidigen gibt dir jetzt dauerhaft +7 Schild.' },
  sekret: { name: 'Frau Ablage', rolle: 'Sekretariat', hallo: ['Haben Sie einen Termin? Nein? Dann haben Sie jetzt einen.', 'Ich weiß alles, was in dieser Schule passiert. Auch das von morgen.'], bitte: 'Dieses Formular hier rechnet sich nicht von selbst. Helfen Sie mir, dann vergesse ich, dass Sie Schüler sind.', knopf: 'Formular ausfüllen (1 Aufgabe)', dank: 'Gestempelt, gelocht, abgeheftet. Zwei Heiltränke aus dem Erste-Hilfe-Schrank, und Sie waren nie hier.' }
};
