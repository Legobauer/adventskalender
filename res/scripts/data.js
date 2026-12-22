// ============================================================================
// KONFIGURATION & RÄTSEL-DATEN
// ============================================================================

const CONFIG = {
  // Trage hier deine Gist-ID ein (der lange Code am Ende deiner Gist-URL)
  gistId: "4d85cf02b906dd708877907ed06f8042",
  gistFilename: "fortschritt.json",

  // Welches Jahr & welcher Monat gelten für den Kalender? (11 = Dezember in JS, da 0-basiert!)
  calendarYear: 2026,
  calendarMonth: 11, // 11 = Dezember

  // Punkte- / Taler-Werte
  pointsBase: 100,
  costHint: 30,
  costSolution: 70
};

// Einleitungstext für das Willkommens-Pop-up auf der Startseite
// (Du kannst hier auch HTML-Tags wie <br> oder <strong> nutzen)
const INTRO_TEXT = {
  title: "Willkommen im digitalen Adventskalender!",
  body: `
    <p>Schön, dass ihr den Weg zur Website gefunden habt!</p>
    <p>Jeden Tag wird es ab jetzt eine Aufgabe geben. Ein Rätsel, eine Knobelaufgabe oder sogar eine Challenge? Ihr werdet es noch früh genug sehen!</p>
    <p>Doch als erstes wundert ihr euch sicher, was es mit diesem seltsamen Apparat vor euch auf sich hat. Keine Sorge, das findet ihr schon raus.</p>
    <div style="background:#faf6f0; border:1px solid #e6dfd5; border-radius:12px; padding:12px; margin:14px 0; text-align:center;">
      <strong>Kleiner Tipp:</strong><br>
      <span style="font-size:1.15rem; letter-spacing:1px;">⏼ ➡︎ 🔵 &nbsp;|&nbsp; ⏼ ➡︎ 🔵⚪ &nbsp;|&nbsp; 🔢 ➡︎ ⏯ ➡︎ 🟢╱🔴</span>
    </div>
    <p><strong>Das Taler-System:</strong><br>
    Für jedes gelöste Rätsel bekommt ihr <strong>100 Taler</strong>.<br>
    • Braucht ihr einen <strong>Hinweis</strong>, kostet euch das <strong>30 Taler</strong>.<br>
    • Lasst ihr euch die <strong>komplette Lösung</strong> anzeigen, kostet das weitere <strong>70 Taler</strong>.</p>
    <p>Viel Spaß beim Rätseln und eine schöne Adventszeit!</p>
  `
};


// Alle 24 Türchen (Tag 1 als Beispiel ausgefüllt, Tag 2-24 als Vorlage)
const RAETSEL_DATA = {
  1: {
    topic: "Mathe",
    title: "Knifflige Weihnachten",
    intro: "Wir starten erstmal leicht mit einer kleinen Kettenaufgabe. Viel Spaß!",
    question: "(((9876-3456):6)*4)+549",
    image: "res/img/01/01.png", // Pfad relativ zum Ordner 'subpages/' (leer lassen "", falls kein Bild)
    hint: "Wenn ihr es nicht im Kopf schafft, dürft ihr jetzt doch den Taschenrechner herausholen.",
    solutionText: "9.876 - 3.456 = 6.420 | 6.420 : 6 = 1.070 | 1.070 * 4 = 4.280 | 4.280 + 549 = 4.829",
    code: "4829"
  },
  2: {
    topic: "Logik",
    title: "Komplizierte Vergangenheit",
    intro: "Und weiter geht die wilde Fahrt! Rätsel 2 eilt gleich herbei!",
    question: "👵i🧓i 📅 + √4",
    image: "",
    hint: "Geburtsdatum",
    solutionText: `Omi & Omis Geburtsdatum + 2 = 1953`,
    code: "1953"
  },
  3: { /*3D Druck vorher anschmeißen! */
    topic: "Sprachen • Kunst",
    title: "Am Ende des Lateins",
    intro: "Das heutige Rätsel könnte auch ein Vokabeltest sein! Und das in dreifacher hinsicht.",
    question: "tribus dimensionibus altus",
    image: "res/img/03/03.png",
    hint: "🪜 🧊🖨️",
    solutionText: `Auf dem Dachboden im 3D Drucker`,
    code: "Ein bisschen Bewegung ist immer gut. Schaut doch einfach selbst nach!"
  },
   4: { 
    topic: "Erkunden",
    title: "Auf Wanderschaft",
    intro: `Heute geht es mal an die frische Luft! Ein bisschen Bewegung ist immer gut. Mal sehen wohin euch der Weg verschlägt?

Ihr dürft die Koordinaten einlesen sobald ihr das Haus verlassen habt!

Aufgeben oder verschieben ist keine Option!`,
    question: `↓ 52°26'32.5"N 13°28'41.0"E ↓↓🌟↓↓`,
    image: "res/img/04/04",
    hint: `Denn Koordinaten nach unten folgen und nach oben schauen!`,
    solutionText: `Seid ihr dem ↓ gefolgt und unter der Brücke? 
    Sucht nach der kleinen 🌟 Box um die Ecke links auf 11 Uhr.`,
    code: "6284"
  },
  5: {
    topic: "Film",
    title: "Frame für frame",
    intro: "Heute wird es episch (Und wir bleiben drinnen). Viel Spaß bei dieser NEUEN Herausforderung!",
    question: "🦖🌍🦴🦴🦴 [01:53:20]",
    image: "res/img/05/05.png",
    hint: "Film: Jurassic World III - Letze Zahl 7",
    solutionText: `Wenn ihr im richtigen Moment stoppt solltet ihr den Code im Terminal sehen:`,
    code: "9517"
  },
  6: { 
    topic: "Mathe • Variablen",
    title: "Nikolausstiefel",
    intro: "Habt ihr schon geguckt, was euch der Nikolaus in die Stiefel gesteckt hat? Zählt mal nach!",
    question: `🥾 = Anzahl an Süßigkeiten in euren Stiefeln zusammen
    (Taschenrechner) RAD

    √(9253764) × (sin(ln(🥾))² + cos(ln(🥾))²) + (🥾 ÷ 🥾) − 1`,
    image: "res/img/06/06.png",
    hint: "Hast du den Taschenrechner wirklich auf RAD gestellt? Such im wissenschaftlichen Modus",
    solutionText: "Egal was du für eine Zahl für 🥾 einsetzt, es kommt immer das gleiche raus.",
    code: "3042"
  },
  7: { 
    topic: "Handwerk",
    title: "Manchmal braucht man Werkzeuge",
    intro: "Heute gibt es mal nichts zu rechnen sondern nur zu recharchieren. Viel Spaß!",
    question: `<div class="ai-prompt-box">┌──────────────────────────────┐
│ 🖼️ + 𝙸𝚗𝚝𝚎𝚛𝚗𝚊𝚝𝚒𝚘𝚗𝚊𝚕𝚎𝚜         │
│      𝙵𝚎𝚒𝚗𝚐𝚎𝚠𝚒𝚗𝚍𝚎          ⬆️ │
└──────────────────────────────┘</div>`,
    image: "res/img/07/07.png",
    hint: "Fügt das Bild mit dem Prompt in eine KI eurer Wahl.",
    solutionText: "Das Bild zeigt einen Querschnitt einer ehemaligen deutschen DIN 960 Schraube. Inszwischen genannt ISO 8765",
    code: "8765"
  },
  8: {
    topic: "Geheim • Backen",
    title: "Eulenpost",
    intro: "Wart ihr heute schon am Briefkasten?",
    question: `Zutaten:
    • Boden: 200 g Mehl, 100 g Butter, 80 g Zucker, 1 Ei
    • Füllung: 1 kg Magerquark, 200 g Zucker, 3 Eier, 1 Päckchen Vanillepuddingpulver, etwas Zitronensaft
    Zubereitung:
    Boden kneten und in eine Springform drücken. Zutaten für das Passwort zusammenrühren, darauf gießen und bei 175 °C ca. 60 Minuten backen.
    `,
    image: "res/img/08/08.png",
    hint: "Passwort Käsekuchen",
    solutionText: "Ihr müsst bei der Nummer aus dem Brief anrufen!",
    code: "----" /*5190*/
  },
  9: {
    topic: "Chemie",
    title: "Eine besodere Verbindung",
    intro: "Spontan durchs Chemie-Labor gelaufen, nicht richtig aufgepasst und den Papierkorb im Weg übersehen. Gestolpert. Abgefangen. In ein Regal gestürzt. Zack! Bumm! Bang! Und schon ist der ganze Boden voller Scherben. Die Chemikalien jedoch haben sich vermischt und reagieren miteinander. DU musst schnell mit dem PSE prüfen, um was für eine Verbindung und Zahlen es sich handelt, nicht dass sie hoch reaktiv und gefährlich ist! Und danach aufräumen, den ORDUNG muss sein!",
    question: `Ⓦ Chrom + Stickstoff + Sauerstoff ⟶ Chromnitridoxid |exotherm
    Ⓑ ?? + ? + ? ⟶ CrNO
    `,
    image: "res/img/09/09.png",
    hintCost: 15,
    hint: "https://t1p.de/PeriodensystemDerElemente (Ordnungszahlen)",
    solutionText: "Die Ordnungszahlen der Elemente Chrom (24), Stickstoff (7) und Sauerstoff (8) ergeben die Lösung 2478.",
    code: "2478"
  },
  10: {
    topic: "Geheim",
    title: "Ein code'iger Code!",
    intro: "Inzwischen besteht sogar die Gefahr, dass unsere sichere Fernsprechapparat-Verbindung abgehört wird. Daher müssen wir auf alt bewährte Mittel zurückgreifen. Die Nummer habt ihr ja noch, dann wisst ihr ja wie ihr uns erreichen könnt! [𝐷𝑖𝑒 𝑂𝑟𝑔𝑎𝑛𝑖𝑠𝑎𝑡𝑖𝑜𝑛]",
    question: "Hört gut zu! (Wenn es ᴘʀᴏʙʟᴇᴍᴇ gibt, holt euch heute ruhig einen Hinweis, heute mal kostenlos!)",
    image: "res/img/10/10.png",
    hintCost: 0, // hinweis heute kostenlos
    hint: `❶ Wenn die Telefonverbindung zu kompliziert ist, könnt ihr auch hier nochmal nachhören: [https://t1p.de/morsecode10]
    ❷ Ansonsten öffnet einmal das schwarze Kästchen, mit der Nummer 07`,
    solutionText: "Der Morsecode verrät, der code lautet 6931",
    code: "6931"
  },
  11: {
    topic: "Geschichte",
    title: "Vor ewiger Zeit",
    intro: "Wir machen eine kleine Zeitreise nach Portugal. Eine verherende Schlacht entschied damals über die Unabhängigkeit des ganzen Landes – und heute darüber, ob ihr eure Schokolade bekommt.",
    question: "Der alte Schlachtplan verrät euch etwas über die Zeit dieses historischen Triumphs.",
    image: "res/img/11/11.png",
    hintCost: 40,
    hint: "Die vier Farbkleckse (Gold – Grün – Lila – Blau) zeigen euch, was ihr zählen müsst: goldene Krone beim Lager, grüne Heeresblöcke in der Mitte, lila X-Markierungen auf der Portugal-Karte und blaue Schilde im großen Wappen.",
    solutionText: "1 Goldene Krone, 3 Grüne Heere, 8 Lila Kreuze, 5 Blaue Schilde",
    code: "1385"
  },
  12: {
    topic: "Suche",
    title: "Unter der Lupe",
    intro: "Halbzeit! Die Hälfte ist fast geschaft doch es warten danach noch 12 weitere spannende Herausforderungen auf eucht. Aber jetzt erstmal viel Spaß bei dieser!",
    question: `<img src="res/img/12/1.png" style="height: 1.5em; vertical-align: middle;"> 
<img src="res/img/12/2.png" style="height: 1.5em; vertical-align: middle;"> 
<img src="res/img/12/3.png" style="height: 1.5em; vertical-align: middle;"> 
<img src="res/img/12/4.png" style="height: 1.5em; vertical-align: middle;">`,
    image: "",
    hint: "",
    solutionText: `Zettel 5 7 2 0`,
    code: "5720"
  },
  13: {
    topic: "Sudoku",
    title: "Knifflig",
    intro: "Heute wartet ein spannendes Sudoku auf euch. Mal sehen ob ihr es lösen könnt!?",
    question: "ABCD",
    image: "res/img/13/13.png",
    hintCost: 0,
    hint: "Heute gibt es keinen Hinweis",
    solutionText: "Gelöst stehen an den Stellen A, B, C und D:",
    code: "8361"
  },
  14: {
    topic: "Zählen",
    title: "Zählen macht Spaß",
    intro: "Zum Einschlafen kann man Schäfchen zählen, ihr zählt heute Punkte. Und schlaft dabei hoffentlich nicht ein.",
    question: "Viel Spaß! ( • = 1 )",
    image: "res/img/14/14.png",
    hintCost: 30,
    hint: "Auf der linken Seite vom Baum (bis zur Mitte bei Spalte 45) liegen exakt 244 blaue Punkte – ihr müsst also nur noch rechts zählen.",
    solutionText: "Blaue Punkte (469) + 2.125 (Rest) = 2.594 Punkte ",
    code: "2594"
  },
  15: {
    topic: "Suchen",
    title: "Such",
    intro: "Heute mal simpel. viel Spaß!",
    question: "🖨",
    image: "",
    hintCost: 30,
    hint: "Drucker",
    solutionText: "Im Drucker",
    code: "----"
  },
  16: {
    topic: "Mathe" ,
    title: "Knifflige Weihnachten 2",
    intro: "Wir machen weiter mit einer weihnachtlichen Zahlenkette – finde die fehlende Zahl am Ende! Viel Spaß!" ,
    question: "Start: 12.500 ➔ (- 3.800) ➔ (: 5) ➔ (* 4) ➔ (+ 2.112) = ?" ,
    image: "" ,
    hint: "Rechne Schritt für Schritt von links nach rechts – wenn es im Kopf zu schwer wird, hilft der Taschenrechner." ,
    solutionText: "12.500 - 3.800 = 8.700 | 8.700 : 5 = 1.740 | 1.740 * 4 = 6.960 | 6.960 + 2.112 = 9.072",
    code: "9072"
  },
  17: {
    topic: "Logik" ,
    title: "Ach ja, logisch!",
    intro: "Heute ist die Logik gefragt, ihr kennt das Spiel. Viel Spaß!" ,
    question: `Erratet die Zahl
1 2 3 4	》○ ○
5 6 7 8	》○ ○
3 8 1 9	》●
7 4 2 0	》○ ○
2 7 5 3 》○ ○ ○ ○` ,
    image: "res/img/17/17.png" ,
    hint: "○ = richtige Zahl an falscher Stelle / ● = richtige Zahl an richtiger Stelle" ,
    solutionText: "Wenn man nach den Regeln der Symbole die falschen Zahlen ausschließen kann kommt man auf den richtigen Code:",
    code: "3725"
  },
  18: {
    topic: "Geschichte",
    title: "Mal wieder ɢᴇʜᴇɪᴍ",
    intro: "Und wir machen mal wieder eine kleine Zeitreise. Diesmal aber nicht nach Portugal sondern ins Land der Pizza und Pasta (nur knappe zweitausen Jahre vorher)",
    question: "Heute ist die Mission klar. Ihr habt eine wichtige (und streng geheime) Botschaft abgefangen. Allerdings ist sie verschlüsselt - und ihr habt keine Ahnung wie ihr sie läsen könnt!",
    image: "res/img/18/18.png",
    hintCost: 30,
    hint: "Nutzt den Cäsar-Code zum deschiffrieren!",
    solutionText: `H --(-3)-> E (5)
G --(-3)-> D (4)
K --(-3)-> H (8)
L --(-3)-> I (9)` ,
    code: 5489
  },
  19: {
    topic: "Informatik",
    title: "Zwischen Nullen und Einsen",
    intro: "Gestern Antike, heute Neuzeit. So schnell kann die Zeit vergehen!",
    question: "11001011110",
    image: "res/img/19/19.png",
    hintCost: 30,
    hint: 
    `Wie man zählt:
    128 512 256 128 64 32 16 8 4 2 1
    1   1   0   0   1  0  1  1 1 1 0
    `,
    solutionText: "In Binär ergibt sich folgender Code:",
    code: "1630"
  },
  20: {
    topic: "Technik",
    title: "𝐄𝐑𝐑_𝐈𝐍𝐓𝐄𝐑𝐍𝐄𝐓_𝐃𝐈𝐒𝐂𝐎𝐍𝐍𝐄𝐂𝐓𝐄𝐃",
    intro: "Heute wäre das Rätsel leicht, wenn ihr doch einfach ein anderes Internet hättet.",
    question: "🛜",
    image: "res/img/20/20.png",
    hintCost: 30,
    hint: "Guck mal nach dem WLAN",
    solutionText: "Wenn ihr die WLAN-Einstellungen öffnet seht ihr einen Hotspot mit dem Code im Namen.",
    code: "7954"
  },
  21: {
    topic: "Suche",
    title: "Holz",
    intro: "Heute müsst ihr mal wieder auf die Suche gehen. Diesmal sucht ihr Farben.",
    question: `Wo im Haus findet ihr bunte Zahlen?
<div style="display: flex; align-items: center; gap: 10px;">
  <img src="res/img/21/1.jpg" style="height: 3em;"> 
  <img src="res/img/21/2.jpg" style="height: 3em;"> 
  <img src="res/img/21/3.jpg" style="height: 3em;"> 
  <img src="res/img/21/4.jpg" style="height: 3em;">
</div>`,
    image: "",
    hintCost: 30,
    hint: "Sucht in Piets Zimmer",
    solutionText: "Vergleicht mal die Farben mit dem Mobile in Piets Zimmer.",
    code: "4208"
  },
  22: {
    topic: "Film",
    title: "Serienmarathon",
    intro: `Noch 2 Tage bis Heilig Abend, was da noch für Rätsel auf euch warten...
    Aber jetzt erstmal zur heutigen Challenge. Schafft ihr es alle Filme und Serien zu erraten und den richtigen Moment abzupassen um auf den Code zu kommen?
    Viel Spaß!`,
    question: `
    <div style="display: flex; flex-direction: column; gap: 15px;">

      <!-- Zeile 1 -->
      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <a href="res/img/22/film/1.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/film/1.png" alt="Bild 1" style="width: 75px; height: auto; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>

        <div style="border: 1px solid #333; padding: 8px 12px; border-radius: 4px; font-weight: bold;">01:05:54</div>

        <a href="res/img/22/obj/1_1.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/obj/1_1.png" alt="Bild 2" style="width: auto; height: 65px; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>
      </div>

      <!-- Zeile 2 -->
      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <a href="res/img/22/film/2.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/film/2.png" alt="Bild 3" style="width: 75px; height: auto; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>

        <div style="border: 1px solid #333; padding: 8px 12px; border-radius: 4px; font-weight: bold;">00:05:03</div>

        <a href="res/img/22/obj/2_1.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/obj/2_1.png" alt="Bild 4" style="width: auto; height: 65px; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>

        <a href="res/img/22/aurebesh.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/s3f7.png" alt="Folge" style="width: auto; height: 65px; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>
      </div>

      <!-- Zeile 3 -->
      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <a href="res/img/22/film/3.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/film/3.png" alt="Bild 5" style="width: 75px; height: auto; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>

        <div style="border: 1px solid #333; padding: 8px 12px; border-radius: 4px; font-weight: bold;">00:02:29</div>

        <a href="res/img/22/obj/3_1.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/obj/3_1.png" alt="Bild 6" style="width: auto; height: 65px; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>
      </div>

      <!-- Zeile 4 -->
      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <a href="res/img/22/film/4.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/film/4.png" alt="Bild 7" style="width: 75px; height: auto; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>

        <div style="border: 1px solid #333; padding: 8px 12px; border-radius: 4px; font-weight: bold;">01:52:20</div>

        <a href="res/img/22/obj/4_1.png" target="_blank" rel="noopener noreferrer" ontouchstart="this.style.transform='scale(0.95)'" ontouchend="this.style.transform='scale(1)'" style="position: relative; display: inline-block; border: 2px solid #0078d4; border-radius: 8px; padding: 3px; background: #fff; box-shadow: 0 3px 6px rgba(0,0,0,0.2); transition: transform 0.1s; text-decoration: none;">
          <img src="res/img/22/obj/4_1.png" alt="Bild 8" style="width: auto; height: 65px; display: block; border-radius: 4px;">
          <span style="position: absolute; bottom: -6px; right: -6px; background: #0078d4; color: #fff; font-size: 11px; padding: 2px 5px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🔍</span>
        </a>
      </div>

    </div>
    `,
    image: "res/img/22/22.png",
    hintCost: 70,
    hint: 
    `
    <div style="display: flex; align-items: center; gap: 10px;">
      <img src="res/img/22/hint/1_9.png" style="height: 3em;"> 
      <img src="res/img/22/hint/2_8.png" style="height: 3em;"> 
      <img src="res/img/22/hint/3_1.png" style="height: 3em;"> 
      <img src="res/img/22/hint/4_6.png" style="height: 3em;">
    </div>
    `,
    solutionText: `9 Avengers mit Zeitreisehandschuh (oder habt ihr Rocket übersehen?),
    8 Imperiale Angehörige des Schatten-Rates als Hologramme
    1 Imperiale Klasse-I-Sternzerstörer, die "Devistator"
    6 original Anvengers, zusammen als Team`,
    code: "9816"
  },
}

// Automatischer Platzhalter-Generator für uneingetragene Tage 
// Automatischer Platzhalter nur für Tage, die oben noch nicht eingetragen sind
for (let tag = 1; tag <= 24; tag++) {
  if (!RAETSEL_DATA[tag]) {
    const padded = String(tag).padStart(2, "0");
    RAETSEL_DATA[tag] = {
      topic: `Advents-Thema Tag ${tag}`,
      title: `Rätsel Nummer ${tag}`,
      intro: `Willkommen bei Türchen Nummer ${tag}! Mach es dir gemütlich und lies dir die Aufgabe genau durch.`,
      question: `Hier folgt noch deine Rätsel-Aufgabe für den ${tag}. Dezember.`,
      image: "",
      hint: `Ein kleiner Tipp für Tag ${tag}: Schau genau hin!`,
      solutionText: `Der Lösungsweg für Tag ${tag} führt direkt zum Zielcode.`,
      code: `${padded}${padded}`
    };
  }
}
