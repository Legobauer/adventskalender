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
  title: "Willkommen zu eurem digitalen Adventskalender!",
  body: `
    <p>Schön, dass ihr da seid! Hinter jedem der 24 Türchen verbirgt sich ein kleines Rätsel.</p>
    <p>Die Lösung jedes Rätsels ist immer ein <strong>4-stelliger Zahlencode</strong>, mit dem ihr euer echtes Türchen am Kalender öffnen könnt.</p>
    <p><strong>So funktionieren die Taler:</strong><br>
    Für jedes gelöste Rätsel bekommt ihr <strong>100 Taler</strong>.<br>
    • Braucht ihr einen <strong>Hinweis</strong>, kostet euch das <strong>30 Taler</strong>.<br>
    • Lasst ihr euch die <strong>komplette Lösung</strong> anzeigen, kostet das weitere <strong>70 Taler</strong>.</p>
    <p>Viel Spaß beim Knobeln und eine schöne Adventszeit!</p>
  `
};

// Alle 24 Türchen (Tag 1 als Beispiel ausgefüllt, Tag 2-24 als Vorlage)
const RAETSEL_DATA = {
  1: {
    topic: "Mathematik & Logik",
    title: "Die weihnachtliche Kettenaufgabe",
    intro: "Zum Aufwärmen starten wir heute mit einer kleinen Rechenaufgabe für eure grauen Zellen. Nehmt euch gerne Zettel und Stift zur Hand!",
    question: "Starte mit der Anzahl der Türchen eines Adventskalenders. Multipliziere diese Zahl mit 50. Addiere nun die Anzahl der Kerzen auf einem Adventskranz mal 10. Ziehe danach 6 ab. Welche 4-stellige Zahl kommt heraus?",
    image: "res/img/01/aufgabe.jpg", // Pfad relativ zum Ordner 'subpages/' (leer lassen "", falls kein Bild)
    hint: "Ein Adventskalender hat 24 Türchen und ein Adventskranz hat 4 Kerzen. Rechne Schritt für Schritt von links nach rechts.",
    solutionText: "24 × 50 = 1.200. Dazu kommen 4 × 10 = 40, ergibt 1.240. Minus 6 ergibt genau 1.234.",
    code: "1234"
  },
  2: {
    topic: "Tagesthema 2",
    title: "Titel für Tag 2",
    intro: "Kleiner Einleitungstext für Tag 2...",
    question: "Hier steht die Aufgabenstellung für Tag 2.",
    image: "", // z. B. "res/img/02/bild.png" oder leer "" lassen, wenn kein Bild angezeigt werden soll
    hint: "Das ist der Hinweis für Tag 2.",
    solutionText: "Hier steht der ausführliche Lösungsweg für Tag 2.",
    code: "0000"
  }
};

// Automatischer Platzhalter-Generator für Tage 3 bis 24, damit beim Testen nichts crasht
// (Sobald du einen Tag oben in RAETSEL_DATA einträgst, wird dieser Platzhalter automatisch überschrieben)
for (let tag = 3; tag <= 24; tag++) {
  const padded = String(tag).padStart(2, "0");
  RAETSEL_DATA[tag] = {
    topic: `Advents-Thema Tag ${tag}`,
    title: `Rätsel Nummer ${tag}`,
    intro: `Willkommen bei Türchen Nummer ${tag}! Mach es dir gemütlich und lies dir die Aufgabe genau durch.`,
    question: `Hier folgt noch deine Rätsel-Aufgabe für den ${tag}. Dezember.`,
    image: "", // Falls vorhanden z. B. `res/img/${padded}/aufgabe.jpg`
    hint: `Ein kleiner Tipp für Tag ${tag}: Schau genau hin!`,
    solutionText: `Der Lösungsweg für Tag ${tag} führt direkt zum Zielcode.`,
    code: `${padded}${padded}`
  };
}
