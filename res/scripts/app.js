
// ============================================================================
// ADVENTSKALENDER LOGIK (Gist-Sync, Taler, Datum, Navigation)
// ============================================================================

const STORAGE_KEYS = {
    token: "adventskalender_gist_token",
    devMode: "adventskalender_dev_mode",
    fallbackState: "adventskalender_local_state"
};

// Standard-Zustand, falls das Gist noch leer ist
let appState = {
    taler: 0,
    introSeen: false,
    tage: {}
};

// ----------------------------------------------------------------------------
// 1. INITIALISIERUNG BEIM SEITENAUFRUF
// ----------------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", async () => {
    handleUrlParams();
    setupHeaderScrollEffect();

    setLoading(true);
    await loadStateFromGist();
    setLoading(false);

    updateHeaderUI();

    const isSubpage = document.body.dataset.page === "subpage";

    if (isSubpage) {
        initSubpage();
    } else {
        initHomePage();
    }
});

// ----------------------------------------------------------------------------
// 2. URL-PARAMETER
// ----------------------------------------------------------------------------

function handleUrlParams() {
    const params = new URLSearchParams(window.location.search);

    const urlToken = params.get("token");

    if (urlToken) {
        localStorage.setItem(STORAGE_KEYS.token, urlToken.trim());
        params.delete("token");
    }

    const urlDev = params.get("dev");

    if (urlDev === "true") {
        localStorage.setItem(STORAGE_KEYS.devMode, "true");
    } else if (urlDev === "false") {
        localStorage.removeItem(STORAGE_KEYS.devMode);
    }

    if (urlToken) {
        const newSearch = params.toString();
        const newUrl = window.location.pathname +
            (newSearch ? `?${newSearch}` : "");

        window.history.replaceState({}, "", newUrl);
    }
}

function getToken() {
    return localStorage.getItem(STORAGE_KEYS.token) || "";
}

function isDevMode() {
    return localStorage.getItem(STORAGE_KEYS.devMode) === "true";
}

// ----------------------------------------------------------------------------
// 3. GITHUB GIST SYNCHRONISATION
// ----------------------------------------------------------------------------

async function loadStateFromGist() {
    const token = getToken();

    if (
        !token ||
        !CONFIG.gistId ||
        CONFIG.gistId === "DEINE_GIST_ID_HIER_EINTRAGEN"
    ) {
        console.warn("Kein Gist-Token oder keine Gist-ID gesetzt. Nutze lokalen Speicher.");

        const local = localStorage.getItem(STORAGE_KEYS.fallbackState);

        if (local) {
            try {
                appState = { ...appState, ...JSON.parse(local) };
            } catch (err) {
                console.error("Lokaler Spielstand ist ungültig:", err);
            }
        }

        return;
    }

    try {
        const response = await fetch(
            `https://api.github.com/gists/${CONFIG.gistId}?t=${Date.now()}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/vnd.github+json"
                }
            }
        );

        if (!response.ok) {
            throw new Error(`GitHub API Fehler: ${response.status}`);
        }

        const gistData = await response.json();
        const fileContent = gistData.files?.[CONFIG.gistFilename]?.content;

        if (fileContent) {
            const parsed = JSON.parse(fileContent);

            appState = {
                taler: typeof parsed.taler === "number" ? parsed.taler : 0,
                introSeen: Boolean(parsed.introSeen),
                tage: parsed.tage || {}
            };
        }

    } catch (err) {
        console.error("Fehler beim Laden aus dem Gist:", err);
        showToast("Verbindungsfehler beim Laden des Spielstands.", "error");
    }
}

async function saveStateToGist() {
    // Immer auch lokal sichern
    localStorage.setItem(
        STORAGE_KEYS.fallbackState,
        JSON.stringify(appState)
    );

    updateHeaderUI();

    const token = getToken();

    if (
        !token ||
        !CONFIG.gistId ||
        CONFIG.gistId === "DEINE_GIST_ID_HIER_EINTRAGEN"
    ) {
        return;
    }

    try {
        const response = await fetch(
            `https://api.github.com/gists/${CONFIG.gistId}`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: "application/vnd.github+json",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    files: {
                        [CONFIG.gistFilename]: {
                            content: JSON.stringify(appState, null, 2)
                        }
                    }
                })
            }
        );

        if (!response.ok) {
            throw new Error(`Speichern fehlgeschlagen: ${response.status}`);
        }

    } catch (err) {
        console.error("Fehler beim Speichern ins Gist:", err);
        showToast("Achtung: Konnte Stand nicht online synchronisieren!", "error");
    }
}

// ----------------------------------------------------------------------------
// 4. HEADER, SCORE & SCROLL-EFFEKT
// ----------------------------------------------------------------------------

function setupHeaderScrollEffect() {
    const header = document.getElementById("main-header");

    if (!header) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

function updateHeaderUI() {
    const scoreEl = document.getElementById("taler-count");

    if (scoreEl) {
        scoreEl.textContent = appState.taler;
    }

    const devControls = document.getElementById("dev-controls");

    if (devControls) {
        devControls.style.display = isDevMode() ? "flex" : "none";
    }
}

// Developer-Funktion: Kompletten Spielstand zurücksetzen

async function resetAllProgress() {
    if (!confirm("DEV-MODUS: Wirklich den gesamten Fortschritt und alle Taler auf 0 zurücksetzen?")) {
        return;
    }

    setLoading(true);

    appState = {
        taler: 0,
        introSeen: false,
        tage: {}
    };

    await saveStateToGist();

    setLoading(false);
    window.location.reload();
}

// ----------------------------------------------------------------------------
// 5. HAUPTSEITE (index.html)
// ----------------------------------------------------------------------------

function initHomePage() {
    const introModal = document.getElementById("intro-modal");
    const introTitle = document.getElementById("intro-title");
    const introBody = document.getElementById("intro-body");
    const closeIntroBtn = document.getElementById("close-intro-btn");
    const openIntroBtn = document.getElementById("open-intro-btn");

    // Einleitungstext aus data.js befüllen
    if (introTitle && introBody) {
        introTitle.textContent = INTRO_TEXT.title;
        introBody.innerHTML = INTRO_TEXT.body;
    }

    // Beim allerersten Besuch automatisch öffnen
    if (!appState.introSeen && introModal) {
        introModal.classList.add("active");
    }

    // Einleitung schließen & im Gist merken
    if (closeIntroBtn) {
        closeIntroBtn.addEventListener("click", async () => {
            introModal.classList.remove("active");

            if (!appState.introSeen) {
                appState.introSeen = true;
                await saveStateToGist();
            }
        });
    }

    // Einleitung erneut öffnen
    if (openIntroBtn) {
        openIntroBtn.addEventListener("click", () => {
            introModal.classList.add("active");
        });
    }

    renderCalendarGrid();
}

// ----------------------------------------------------------------------------
// TÜRCHEN-FREIGABE
// ----------------------------------------------------------------------------

function isDoorUnlocked(day) {
    if (isDevMode()) return true;

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    if (currentYear > CONFIG.calendarYear) return true;
    if (currentYear < CONFIG.calendarYear) return false;

    if (currentMonth > CONFIG.calendarMonth) return true;
    if (currentMonth < CONFIG.calendarMonth) return false;

    return currentDay >= day;
}

function isTodayDoor(day) {
    const now = new Date();

    return (
        now.getFullYear() === CONFIG.calendarYear &&
        now.getMonth() === CONFIG.calendarMonth &&
        now.getDate() === day
    );
}

// ----------------------------------------------------------------------------
// KALENDER-GRID
// ----------------------------------------------------------------------------

function renderCalendarGrid() {
    const grid = document.getElementById("calendar-grid");

    if (!grid) return;

    grid.innerHTML = "";

    for (let day = 1; day <= 24; day++) {
        const door = document.createElement("button");
        door.className = "door-card";

        const dayState = appState.tage[day] || {};
        const unlocked = isDoorUnlocked(day);

        if (dayState.completed) {
            door.classList.add("completed");
        } else if (isTodayDoor(day)) {
            door.classList.add("today");
        } else if (!unlocked) {
            door.classList.add("locked");
        }

        const paddedDay = String(day).padStart(2, "0");

        let statusBadge = "";

        if (dayState.completed) {
            statusBadge = `<span class="door-status">✓ Gelöst (${dayState.earned ?? 0} Taler)</span>`;
        } else if (!unlocked) {
            statusBadge = `<span class="door-status">🔒 ${paddedDay}.12.</span>`;
        } else {
            statusBadge = `<span class="door-status">Offen</span>`;
        }

        door.innerHTML = `
            <span class="door-number">${day}</span>
            ${statusBadge}
        `;

        door.addEventListener("click", () => {
            if (!isDoorUnlocked(day)) {
                door.classList.add("too-early");

                showToast(
                    `Geduld! Türchen ${day} wird erst am ${paddedDay}.12. geöffnet.`,
                    "error"
                );

                setTimeout(() => {
                    door.classList.remove("too-early");
                }, 1200);

                return;
            }

            window.location.href = `/adventskalender/subpages/subpage.html?tag=${day}`;
        });

        grid.appendChild(door);
    }
}

// ----------------------------------------------------------------------------
// 6. RÄTSEL-SUBPAGE (subpages/subpage.html)
// ----------------------------------------------------------------------------

function initSubpage() {
    const params = new URLSearchParams(window.location.search);
    const tag = parseInt(params.get("tag"), 10);

    // Sicherheits-Check: Gültiger Tag & schon freigeschaltet?
    if (!tag || tag < 1 || tag > 24 || !isDoorUnlocked(tag)) {
        window.location.href = "../index.html";
        return;
    }

    const data = RAETSEL_DATA[tag];

    // Dynamisches Favicon mit der aktuellen Tageszahl setzen
    const favicon = document.getElementById("dynamic-favicon");
    if (favicon) {
        favicon.href = `data:image/svg+xml,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%231f4e3d'/><text x='50' y='72' font-family='sans-serif' font-weight='bold' font-size='58' fill='white' text-anchor='middle'>${tag}</text></svg>`;
    }

    if (!data) {
        console.error(`Keine Rätseldaten für Tag ${tag} gefunden.`);
        window.location.href = "../index.html";
        return;
    }

    if (!appState.tage[tag]) {
        appState.tage[tag] = {
            hintUsed: false,
            solutionUsed: false,
            completed: false,
            earned: 0
        };
    }

    const dayState = appState.tage[tag];

    // Prüfen, ob für diesen Tag eigene Hinweiskosten gesetzt sind (sonst Standard 30)
    const currentHintCost = typeof data.hintCost === "number" ? data.hintCost : CONFIG.costHint;

    // Inhalte in die Seite einfügen
    document.getElementById("day-badge").textContent =
        `Türchen ${tag} • ${String(tag).padStart(2, "0")}. Dezember`;

    document.getElementById("day-topic").textContent = data.topic;
    document.getElementById("day-title").textContent = data.title;
    document.getElementById("day-intro").textContent = data.intro;
    document.getElementById("day-question").innerHTML = data.question;

    // Bild anzeigen (falls eins hinterlegt ist)
    const imgContainer = document.getElementById("day-image-container");
    const imgEl = document.getElementById("day-image");

    if (data.image && data.image.trim() !== "") {
        imgEl.alt = data.title;
        imgContainer.style.display = "block";

        const hasExtension = /\.[a-zA-Z0-9]{2,5}$/.test(data.image.trim());

        if (hasExtension) {
            imgEl.onerror = null;
            imgEl.src = data.image;
        } else {
            const extensions = ["jpg", "png", "jpeg", "webp", "gif", "heic"];
            let extIndex = 0;

            const tryNextExt = () => {
                if (extIndex >= extensions.length) {
                    imgContainer.style.display = "none";
                    return;
                }
                imgEl.src = `${data.image.trim()}.${extensions[extIndex]}`;
                extIndex++;
            };

            imgEl.onerror = tryNextExt;
            tryNextExt();
        }
    } else {
        imgContainer.style.display = "none";
    }

    // Hinweis- & Lösungs-Texte vorbereiten
    document.getElementById("hint-text").innerHTML = data.hint;
    document.getElementById("solution-text").textContent = data.solutionText;
    document.getElementById("solution-code").textContent = data.code;

    const hintBtn = document.getElementById("show-hint-btn");
    const hintBox = document.getElementById("hint-box");
    const solutionBtn = document.getElementById("show-solution-btn");
    const solutionBox = document.getElementById("solution-box");
    const completeBtn = document.getElementById("complete-btn");

    // UI-Zustand wiederherstellen
    function refreshSubpageUI() {
        if (dayState.hintUsed) {
            hintBox.classList.add("visible");
            hintBtn.disabled = true;
            hintBtn.textContent = currentHintCost === 0
                ? "Hinweis freigeschaltet (Kostenlos)"
                : `Hinweis freigeschaltet (-${currentHintCost} Taler)`;
        } else {
            hintBtn.textContent = currentHintCost === 0
                ? "💡 Hinweis anzeigen (Kostenlos!)"
                : `💡 Hinweis anzeigen (-${currentHintCost} Taler)`;
        }

        if (dayState.solutionUsed) {
            solutionBox.classList.add("visible");
            solutionBtn.disabled = true;
            solutionBtn.textContent = "Lösung angezeigt (-70 Taler)";
        }

        // Mögliche Rest-Taler berechnen
        let possiblePoints = CONFIG.pointsBase;

        if (dayState.hintUsed) {
        possiblePoints -= getMultiHintSpent();
        }

        if (dayState.solutionUsed) {
            possiblePoints -= CONFIG.costSolution;
        }

        if (possiblePoints < 0) possiblePoints = 0;

        if (dayState.completed) {
            completeBtn.textContent =
                `Bereits abgeschlossen (${dayState.earned} Taler erhalten) – Zurück`;
        } else if (possiblePoints === 0) {
            completeBtn.textContent = "Verstanden & Abschließen (0 Taler)";
        } else {
            completeBtn.textContent =
                `Aufgabe abschließen (+${possiblePoints} Taler sichern)`;
        }
    }


    function getMultiHintSpent() {
        if (!data.multiImageHint || !Array.isArray(dayState.unlockedLevels)) return 0;
        const costs = data.multiImageHint.costs;
        let sum = 0;
        dayState.unlockedLevels.forEach(lvl => {
            for (let i = 0; i < lvl; i++) sum += (costs[i] || 0);
        });
        return sum;
    }


    refreshSubpageUI();

    // Button: Hinweis anzeigen
    // --- SPEZIAL-MODUS: MEHRSTUFIGE BILD-HINWEISE (z. B. Tag 23) ---
    if (data.multiImageHint) {
        // Normalen Hinweis-Button & Box ausblenden
        hintBtn.style.display = "none";
        hintBox.style.display = "none";

        // Array im Spielstand anlegen, das speichert, wie viele Zusatzbilder pro Ort (0..3) frei sind
        if (!Array.isArray(dayState.unlockedLevels)) {
            dayState.unlockedLevels = new Array(0, 0, 0, 0);
        }

        const customContainer = document.createElement("div");
        customContainer.className = "multi-hint-grid";
        customContainer.style.cssText = "display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 14px; margin-bottom: 16px;";
        hintBtn.parentNode.insertBefore(customContainer, hintBtn);

        const stepCosts = data.multiImageHint.costs; // [10, 15, 20]

        function renderMultiImageHint() {
            customContainer.innerHTML = "";

            data.multiImageHint.spots.forEach((spot, spotIdx) => {
                const level = dayState.unlockedLevels[spotIdx] || 0; // 0 = nur Startbild, 1 = +1 Bild, etc.
                const card = document.createElement("div");
                card.style.cssText = "background: #faf6f0; border: 1px solid #e6dfd5; border-radius: 12px; padding: 10px; display: flex; flex-direction: column; gap: 8px; text-align: center;";

                let html = `<strong>Ort ${spotIdx + 1}</strong>`;

                // Alle bisher freigeschalteten Bilder (0 bis level) anzeigen
                for (let i = 0; i <= level; i++) {
                    if (spot.images[i]) {
                        html += `
                          <a href="${spot.images[i]}" target="_blank" title="Zum Vergrößern klicken">
                            <img src="${spot.images[i]}" style="width: 100%; border-radius: 8px; border: 1px solid #ddd; display: block;">
                          </a>`;
                    }
                }

                // Button für die nächste Zoom-Stufe, falls noch nicht alle 3 Zusatzbilder frei sind
                if (level < stepCosts.length && !dayState.completed) {
                    const nextCost = stepCosts[level];
                    html += `<button type="button" class="btn-secondary unlock-spot-btn" data-spot="${spotIdx}" style="font-size: 0.82rem; padding: 8px; text-align: center;">
                               🔍 Bild ${level + 2} (-${nextCost} Taler)
                             </button>`;
                } else {
                    html += `<span style="font-size: 0.78rem; color: #6b5e54;">Alle Bilder frei</span>`;
                }

                card.innerHTML = html;
                customContainer.appendChild(card);
            });

            // Klick-Events für die Freischalt-Buttons
            customContainer.querySelectorAll(".unlock-spot-btn").forEach(btn => {
                btn.addEventListener("click", async () => {
                    const idx = parseInt(btn.dataset.spot, 10);
                    const lvl = dayState.unlockedLevels[idx] || 0;
                    const cost = stepCosts[lvl];

                    if (!confirm(`Möchtest du für Ort ${idx + 1} ein weiteres Hinweis-Bild freischalten? Das kostet ${cost} Taler.`)) {
                        return;
                    }

                    dayState.unlockedLevels[idx] = lvl + 1;
                    renderMultiImageHint();
                    refreshSubpageUI();

                    setLoading(true);
                    await saveStateToGist();
                    setLoading(false);
                });
            });
        }

        renderMultiImageHint();
    } 
    
    hintBtn.addEventListener("click", async () => {
        if (dayState.hintUsed || dayState.completed) return;

        const confirmMsg = currentHintCost === 0
            ? "Möchtest du den kostenlosen Hinweis für heute anzeigen?"
            : `Möchtest du wirklich den Hinweis anzeigen? Das reduziert deine mögliche Belohnung heute um ${currentHintCost} Taler.`;

        if (!confirm(confirmMsg)) {
            return;
        }

        dayState.hintUsed = true;
        refreshSubpageUI();

        setLoading(true);
        await saveStateToGist();
        setLoading(false);
    });

    // Button: Lösung anzeigen
    solutionBtn.addEventListener("click", async () => {
        if (dayState.solutionUsed || dayState.completed) return;

        if (!confirm(
            `Möchtest du wirklich die komplette Lösung inklusive Code anzeigen? Das kostet ${CONFIG.costSolution} Taler.`
        )) {
            return;
        }

        dayState.solutionUsed = true;
        refreshSubpageUI();

        setLoading(true);
        await saveStateToGist();
        setLoading(false);
    });

    // Button: Aufgabe abschließen
    completeBtn.addEventListener("click", async () => {
        if (dayState.completed) {
            window.location.href = "../index.html";
            return;
        }

        let earned = CONFIG.pointsBase;

        if (dayState.hintUsed) {
            earned -= getMultiHintSpent();
        }

        if (dayState.solutionUsed) {
            earned -= CONFIG.costSolution;
        }

        if (earned < 0) earned = 0;

        dayState.completed = true;
        dayState.earned = earned;
        appState.taler += earned;

        setLoading(true);
        await saveStateToGist();
        setLoading(false);

        showSuccessModal(
            earned,
            dayState.hintUsed,
            dayState.solutionUsed
        );
    });
}


// ----------------------------------------------------------------------------
// ERFOLGS-POPUP
// ----------------------------------------------------------------------------

function showSuccessModal(earned, hintUsed, solutionUsed) {
    const modal = document.getElementById("success-modal");
    const titleEl = document.getElementById("success-title");
    const msgEl = document.getElementById("success-message");
    const backBtn = document.getElementById("success-back-btn");

    const params = new URLSearchParams(window.location.search);
    const tag = parseInt(params.get("tag"), 10);

    // Spezielles Finale-Pop-up mit Glücksrad-Animation, Sound & Konfetti am 24. Dezember
    if (tag === 24) {
        const finalTaler = appState.taler;
        const earnedChocolates = Math.round(finalTaler / 100);
        const devChocolates = Math.max(0, 24 - earnedChocolates);

        titleEl.textContent = "Finale Abrechnung... 🎰";
        backBtn.style.visibility = "hidden"; // Erst einblenden, wenn das Glücksrad steht

        msgEl.innerHTML = `
            <div style="margin: 12px 0; padding: 16px; background: #fcf6e6; border: 2px solid #d4a038; border-radius: 16px;">
                <div style="font-size: 0.85rem; color: #7c5812; font-weight: 600;">EUER GESAMTSTAND</div>
                <div id="roulette-counter" style="font-size: 2.6rem; font-weight: 800; color: #1f4e3d; font-family: monospace; line-height: 1.2;">0</div>
                <div style="font-size: 0.85rem; color: #6b5e54;">von 2.400 Talern</div>
            </div>
            <div id="finale-reward-box" style="opacity: 0; transform: translateY(10px); transition: all 0.5s ease;">
                <p style="margin-bottom: 8px;">(Wechselkurs: 100 Taler = 1 Schokokugel)</p>
                <p style="font-size: 1.1rem; margin-bottom: 6px;">🎁 <strong>Eure Belohnung: ${earnedChocolates} Schokokugeln</strong></p>
                <p style="font-size: 0.9rem; color: #6b5e54; margin-bottom: 12px;">🛠️ <em>Entwickler-Gebühr für Hinweise: ${devChocolates} Schokokugeln</em></p>
                <p><strong>Holt euch jetzt eure verdiente Belohnung! Sie wartet auf euch {letztes Rätsel} hier: [📟🛜]</strong></p>
            </div>
        `;

        modal.classList.add("active");
        runFinaleRoulette(finalTaler, titleEl, backBtn);

    } else if (!hintUsed && !solutionUsed && earned === CONFIG.pointsBase) {
        titleEl.textContent = "Meisterleistung! 🎉";
        msgEl.innerHTML = `Super, du hast die Aufgabe komplett ohne Hilfe gelöst und dir volle <strong>${earned} Taler</strong> verdient!`;
        modal.classList.add("active");
    } else if (!solutionUsed && earned > 0) {
        titleEl.textContent = "Stark geknobelt! ✨";
        msgEl.innerHTML = `Du hast das Rätsel mit etwas Hilfe geknackt und dir immerhin <strong>${earned} Taler</strong> gesichert!`;
        modal.classList.add("active");
    } else {
        titleEl.textContent = "Türchen gemeistert! 🎄";
        msgEl.textContent = "Kein Problem, manche Rätsel sind knifflig! Du hast den Code für deinen Kalender und morgen gibt es wieder volle 100 Taler zu holen.";
        modal.classList.add("active");
    }

    backBtn.addEventListener("click", () => {
        window.location.href = "../index.html";
    });
}

// ----------------------------------------------------------------------------
// GLÜCKSRAD-ZÄHLER, SYNTHESIZER-SOUND & KONFETTI FÜR TAG 24
// ----------------------------------------------------------------------------
function runFinaleRoulette(targetScore, titleEl, backBtn) {
    const counterEl = document.getElementById("roulette-counter");
    const rewardBox = document.getElementById("finale-reward-box");

    // Web Audio API (funktioniert direkt nach dem Klick auf "Abschließen")
    let audioCtx = null;
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
    } catch (e) {}

    function playTickSound(progress) {
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        // Tonhöhe steigt leicht gegen Ende an
        osc.frequency.setValueAtTime(320 + progress * 280, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.04);
    }

    function playFanfareSound() {
        if (!audioCtx) return;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 - E5 - G5 - C6
        notes.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            const startTime = audioCtx.currentTime + idx * 0.11;
            osc.frequency.setValueAtTime(freq, startTime);
            gain.gain.setValueAtTime(0.12, startTime);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.55);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(startTime);
            osc.stop(startTime + 0.55);
        });
    }

    const duration = 3200; // 3,2 Sekunden Spannungsbogen
    const startTime = performance.now();
    let lastTickStep = -1;

    function animate(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-Out-Quint Kurve: rast erst los und bremst wie ein Glücksrad stark ab
        const eased = 1 - Math.pow(1 - progress, 5);
        const currentVal = Math.round(eased * targetScore);

        if (counterEl) counterEl.textContent = currentVal;

        // Alle 35 Taler (oder bei jedem finalen Einzelschritt) ein Klick-Geräusch
        const tickStep = Math.floor(currentVal / 35);
        if (tickStep !== lastTickStep && currentVal > 0) {
            playTickSound(progress);
            lastTickStep = tickStep;
        }

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            if (counterEl) {
                counterEl.textContent = targetScore;
                counterEl.style.color = "#a62626";
            }
            titleEl.textContent = "Frohe Weihnachten! 🎅🍫";
            playFanfareSound();
            launchConfetti();

            if (rewardBox) {
                rewardBox.style.opacity = "1";
                rewardBox.style.transform = "translateY(0)";
            }
            if (backBtn) backBtn.style.visibility = "visible";
        }
    }

    requestAnimationFrame(animate);
}

function launchConfetti() {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:999;";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#d4a038", "#a62626", "#1f4e3d", "#2d6a4f", "#f4d35e", "#ee6c4d"];
    const pieces = Array.from({ length: 130 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 10 + 6,
        h: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 2.5,
        speedX: Math.random() * 2 - 1,
        rot: Math.random() * 360,
        rotSpeed: Math.random() * 6 - 3
    }));

    let frame = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rot += p.rotSpeed;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rot * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });

        frame++;
        if (frame < 260) {
            requestAnimationFrame(draw);
        } else {
            canvas.remove();
        }
    }

    requestAnimationFrame(draw);
}



// ----------------------------------------------------------------------------
// 7. HELFER (LADE-ANZEIGE & TOAST-BENACHRICHTIGUNGEN)
// ----------------------------------------------------------------------------

function setLoading(isLoading) {
    const loader = document.getElementById("sync-indicator");

    if (loader) {
        loader.style.opacity = isLoading ? "1" : "0";
    }
}

function showToast(message, type = "info") {
    let toast = document.getElementById("toast-msg");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-msg";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    clearTimeout(toast._timer);

    toast._timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
