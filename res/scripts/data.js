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
    topic: "Sprachen",
    title: "Am Ende des Lateins",
    intro: "Das heutige Rätsel könnte auch ein Vokabeltest sein! Und das in dreifacher hinsicht.",
    question: "tribus dimensionibus altus",
    image: "",
    hint: "🪜 🧊🖨️",
    solutionText: `Auf dem Dachboden im 3D Drucker`,
    code: "Ein bisschen Bewegung ist immer gut. Schaut doch einfach selbst nach!"
  }
};

// Automatischer Platzhalter-Generator für Tage 3 bis 24, damit beim Testen nichts crasht
// (Sobald du einen Tag oben in RAETSEL_DATA einträgst, wird dieser Platzhalter automatisch überschrieben)
for (let tag = 3; tag <= 24; tag++) {
  const padded = String(tag).padStart(2, "0");
  RAETSEL_DATA[tag] = {
    topic: `Advents-Thema Tag ${tag}`,
    title: `Rätsel Nummer ${tag}`,
    intro: `Willkommen bei Türchen Nummer ${tag}! Macht es euch gemütlich und lest euch die Aufgabe genau durch.`,
    question: `Eure Rätsel-Aufgabe für den ${tag}. Dezember.`,
    image: "", // Falls vorhanden z. B. `res/img/${padded}/aufgabe.jpg`
    hint: `Ein kleiner Tipp für Tag ${tag}: Schau genau hin!`,
    solutionText: `Der Lösungsweg für Tag ${tag} führt direkt zum Zielcode.`,
    code: `${padded}${padded}`
  };
}
