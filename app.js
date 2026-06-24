const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");
const rescueButton = document.getElementById("rescueButton");
const rescuePopupOverlay = document.getElementById("rescuePopupOverlay");
const rescuePopupClose = document.getElementById("rescuePopupClose");
const rescuePopupDismissButton = document.getElementById("rescuePopupDismissButton");
const rescuePopupGoButton = document.getElementById("rescuePopupGoButton");
const moodSlider = document.getElementById("moodSlider");
const sliderValue = document.getElementById("sliderValue");
const themeToggle = document.getElementById("themeToggle");
const userNameDisplay = document.getElementById("userNameDisplay");
const nameEntryOverlay = document.getElementById("nameEntryOverlay");
const nameEntryForm = document.getElementById("nameEntryForm");
const nameInput = document.getElementById("nameInput");
const nameEntryStep = document.getElementById("nameEntryStep");
const trustedPeopleStep = document.getElementById("trustedPeopleStep");
const trustedPeopleForm = document.getElementById("trustedPeopleForm");
const trustedPersonInput = document.getElementById("trustedPersonInput");
const trustedPeopleList = document.getElementById("trustedPeopleList");
const trustedPeopleSkipButton = document.getElementById("trustedPeopleSkipButton");
const trustedPeopleFinishButton = document.getElementById("trustedPeopleFinishButton");
const trustedPersonSelect = document.getElementById("trustedPersonSelect");
const markAnchorButton = document.getElementById("markAnchorButton");
const generateSupportMessageButton = document.getElementById("generateSupportMessageButton");
const copySupportMessageButton = document.getElementById("copySupportMessageButton");
const supportMessageText = document.getElementById("supportMessageText");
const supportStatusText = document.getElementById("supportStatusText");
const supportBadge = document.getElementById("supportBadge");
const supportCard = document.getElementById("supportCard");
const rescueSupportText = document.getElementById("rescueSupportText");
const rescueSupportGenerateButton = document.getElementById("rescueSupportGenerateButton");
const rescueSupportCopyButton = document.getElementById("rescueSupportCopyButton");
const tipsSupportPrompt = document.getElementById("tipsSupportPrompt");
const tipsSupportText = document.getElementById("tipsSupportText");
const tipsSupportGenerateButton = document.getElementById("tipsSupportGenerateButton");
const tipsSupportCopyButton = document.getElementById("tipsSupportCopyButton");
const weatherLabel = document.getElementById("weatherLabel");
const settingsButton = document.getElementById("settingsButton");
const settingsMenu = document.getElementById("settingsMenu");
const settingsCloseButton = document.getElementById("settingsCloseButton");
const settingsTrustedPeopleList = document.getElementById("settingsTrustedPeopleList");
const settingsTrustedPeopleForm = document.getElementById("settingsTrustedPersonInput")?.closest("form");
const settingsTrustedPersonInput = document.getElementById("settingsTrustedPersonInput");
const resetOnboardingButton = document.getElementById("resetOnboardingButton");
const swipeCounter = document.getElementById("swipeCounter");
const swipeEmoji = document.getElementById("swipeEmoji");
const swipeTitle = document.getElementById("swipeTitle");
const swipeDescription = document.getElementById("swipeDescription");
const swipeFooter = document.getElementById("swipeFooter");
const swipeCard = document.getElementById("swipeCard");
const swipeActions = document.querySelectorAll(".swipe-action");
const swipeStackLabel = document.getElementById("swipeStackLabel");
const quickHelpButtons = document.querySelectorAll(".quick-help-button");
const checkinChips = document.querySelectorAll(".checkin-chip");
const breathRing = document.getElementById("breathRing");
const breathPhase = document.getElementById("breathPhase");
const breathHint = document.getElementById("breathHint");
const rescueBreathCircle = document.getElementById("rescueBreathCircle");
const rescueBreathLabel = document.getElementById("rescueBreathLabel");
const rescueBreathTime = document.getElementById("rescueBreathTime");
const rescueBreathHint = document.getElementById("rescueBreathHint");
const rescueControlButton = document.getElementById("rescueControlButton");
const todayHeadline = document.getElementById("todayHeadline");
const todayTip = document.getElementById("todayTip");
const dailyAnchor = document.getElementById("dailyAnchor");
const checkinStatus = document.getElementById("checkinStatus");
const journalTextarea = document.getElementById("journalTextarea");
const journalSaveButton = document.getElementById("journalSaveButton");
const journalEntryList = document.getElementById("journalEntryList");
const journalCount = document.getElementById("journalCount");
const journalClearButton = document.getElementById("journalClearButton");
const pippaGuideText = document.getElementById("pippaGuideText");
const pippaDuck = document.getElementById("pippaDuck");

const dailyHeadlines = [
  "Heute ist ein ruhiger Tag",
  "Heute darfst du es langsam angehen",
  "Heute ist genug, einfach nur da zu sein",
  "Heute ist ein Tag für sanfte Schritte"
];

const dailyTips = [
  "Nimm dir nur einen kleinen Augenblick für dich.",
  "Lass den Tag einfach etwas weicher werden.",
  "Ein kurzer Atemzug reicht schon völlig aus.",
  "Du musst heute nichts beweisen."
];

const dailyAnchors = [
  "„Du darfst langsam werden.“",
  "„Nur ein kleiner Schritt zählt heute.“",
  "„Dein Atem ist genug für diesen Moment.“",
  "„Du bist nicht allein in diesem Raum.“"
];

const dailyContentKey = "anker-daily-state";
const onboardingCompleteKey = "anker-onboarding-complete";
const trustedPeopleStorageKey = "anker-trusted-people";
const selectedTrustedPersonKey = "anker-selected-trusted-person";
const anchorTrustedPersonKey = "anker-anchor-trusted-person";
const skipPromptCountKey = "anker-skip-prompt-count";
const pippaMessages = [
  "Ich bin hier und wir machen es ganz langsam, ein Schritt nach dem anderen.",
  "Du musst heute nichts beweisen – nur einen ruhigen Moment für dich schaffen.",
  "Ich bleibe bei dir, auch wenn der Tag gerade ein wenig schwer ist.",
  "Kleine Schritte zählen, und du darfst sie ganz für dich wählen."
];
const pippaMessageStorageKey = "anker-pippa-last-index";
let breathInterval = null;
let rescueCycleInterval = null;
let supportMessage = "";
let skipPromptCount = Number(localStorage.getItem(skipPromptCountKey) || 0);
let rescuePhaseIndex = 0;
let rescueCountdown = 0;
let rescueIsRunning = false;
let rescueIsPaused = false;
let editingJournalId = null;
const journalStorageKey = "anker-journal-entries";
const journalDraftKey = "anker-journal-draft";
const rescuePhases = [
  { label: "Einatmen", duration: 5, scale: 1.18, hint: "Lass den Atem weich einströmen." },
  { label: "Halten", duration: 4, scale: 1.04, hint: "Halte den Atem ruhig und weich." },
  { label: "Ausatmen", duration: 7, scale: 0.82, hint: "Lass die Luft langsam wieder raus." },
  { label: "Halten", duration: 3, scale: 1.0, hint: "Nimm dir einen kleinen Moment." }
];

function getTodayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function buildDailyContent(dateKey) {
  return {
    date: dateKey,
    headline: dailyHeadlines[Math.floor(Math.random() * dailyHeadlines.length)],
    tip: dailyTips[Math.floor(Math.random() * dailyTips.length)],
    anchor: dailyAnchors[Math.floor(Math.random() * dailyAnchors.length)]
  };
}

function getDailyAnchorText() {
  const todayKey = getTodayKey();
  const stored = JSON.parse(localStorage.getItem(dailyContentKey) || "null");
  if (stored && stored.date === todayKey && stored.anchor) {
    return stored.anchor;
  }
  const content = buildDailyContent(todayKey);
  localStorage.setItem(dailyContentKey, JSON.stringify(content));
  return content.anchor;
}

function getNextPippaMessage() {
  const lastIndex = Number(localStorage.getItem(pippaMessageStorageKey) || -1);
  const availableIndexes = pippaMessages
    .map((_, index) => index)
    .filter((index) => index !== lastIndex);

  const nextIndex = availableIndexes.length > 0
    ? availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
    : Math.floor(Math.random() * pippaMessages.length);

  localStorage.setItem(pippaMessageStorageKey, String(nextIndex));
  return pippaMessages[nextIndex];
}

function applyDailyContent() {
  const todayKey = getTodayKey();
  const stored = JSON.parse(localStorage.getItem(dailyContentKey) || "null");
  const content = stored && stored.date === todayKey ? stored : buildDailyContent(todayKey);

  if (!stored || stored.date !== todayKey) {
    localStorage.setItem(dailyContentKey, JSON.stringify(content));
  }

  if (todayHeadline) todayHeadline.textContent = content.headline;
  if (todayTip) todayTip.textContent = content.tip;
  if (dailyAnchor) dailyAnchor.textContent = content.anchor;
  if (pippaGuideText) {
    pippaGuideText.textContent = getNextPippaMessage();
  }
  if (pippaDuck) {
    pippaDuck.textContent = "🦆";
  }
  renderCheckinState(todayKey);
}

function getCheckInKey(dateKey) {
  return `anker-checkin-${dateKey}`;
}

function renderCheckinState(dateKey = getTodayKey()) {
  const selection = localStorage.getItem(getCheckInKey(dateKey));
  checkinChips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.state === selection);
  });

  if (checkinStatus) {
    const labels = {
      calm: "Heute wirkt alles ein wenig ruhiger.",
      tired: "Heute darfst du dich besonders schonen.",
      overwhelmed: "Es ist okay, wenn du es heute langsam angehst."
    };
    checkinStatus.textContent = selection ? labels[selection] : "Noch kein Eintrag heute.";
  }
}

function updateBreathingState(isInhaling) {
  if (breathPhase) {
    breathPhase.textContent = isInhaling ? "Einatmen" : "Ausatmen";
  }
  if (breathHint) {
    breathHint.textContent = isInhaling
      ? "Lass deine Schultern weich werden."
      : "Zieh die Luft langsam wieder raus.";
  }
}

function resetRescueBreathing() {
  if (rescueCycleInterval) {
    clearInterval(rescueCycleInterval);
    rescueCycleInterval = null;
  }
  rescuePhaseIndex = 0;
  rescueCountdown = 0;
  rescueIsRunning = false;
  rescueIsPaused = false;

  if (rescueBreathCircle) {
    rescueBreathCircle.classList.remove("is-active");
    rescueBreathCircle.style.transform = "scale(1)";
  }
  if (rescueBreathLabel) rescueBreathLabel.textContent = "Tippe zum Start";
  if (rescueBreathTime) rescueBreathTime.textContent = "4s";
  if (rescueBreathHint) rescueBreathHint.textContent = "Einatmen • Halten • Ausatmen";
  if (rescueControlButton) rescueControlButton.textContent = "Starten";
}

function renderRescuePhase() {
  const phase = rescuePhases[rescuePhaseIndex];
  if (!phase) return;

  if (rescueBreathCircle) {
    rescueBreathCircle.style.transform = `scale(${phase.scale})`;
    rescueBreathCircle.classList.toggle("is-active", rescueIsRunning && !rescueIsPaused);
  }
  if (rescueBreathLabel) rescueBreathLabel.textContent = phase.label;
  if (rescueBreathTime) rescueBreathTime.textContent = `${rescueCountdown}s`;
  if (rescueBreathHint) rescueBreathHint.textContent = phase.hint;
  if (rescueControlButton) rescueControlButton.textContent = rescueIsPaused ? "Weiter" : rescueIsRunning ? "Pause" : "Starten";
}

function advanceRescuePhase() {
  rescuePhaseIndex = (rescuePhaseIndex + 1) % rescuePhases.length;
  rescueCountdown = rescuePhases[rescuePhaseIndex].duration;
  renderRescuePhase();
}

function startRescueBreathing(forceRestart = false) {
  if (rescueIsRunning && !rescueIsPaused && !forceRestart) return;

  rescueIsRunning = true;
  rescueIsPaused = false;
  if (forceRestart || rescueCountdown <= 0 || rescuePhaseIndex === 0) {
    rescuePhaseIndex = 0;
    rescueCountdown = rescuePhases[0].duration;
  }
  renderRescuePhase();

  if (rescueCycleInterval) {
    clearInterval(rescueCycleInterval);
  }

  rescueCycleInterval = setInterval(() => {
    rescueCountdown -= 1;
    if (rescueCountdown <= 0) {
      advanceRescuePhase();
    } else {
      renderRescuePhase();
    }
  }, 1100);
}

function pauseRescueBreathing() {
  if (!rescueIsRunning) return;
  rescueIsPaused = true;
  if (rescueCycleInterval) {
    clearInterval(rescueCycleInterval);
    rescueCycleInterval = null;
  }
  renderRescuePhase();
}

function toggleRescueBreathing() {
  if (!rescueIsRunning || rescueIsPaused) {
    startRescueBreathing(rescueIsPaused ? false : true);
  } else {
    pauseRescueBreathing();
  }
}

function startBreathing() {
  if (breathRing) {
    breathRing.classList.add("is-active");
  }
  if (rescueBreathCircle) {
    rescueBreathCircle.classList.add("is-active");
  }
  updateBreathingState(true);

  if (breathInterval) {
    clearInterval(breathInterval);
  }

  breathInterval = setInterval(() => {
    updateBreathingState(breathPhase?.textContent === "Ausatmen");
  }, 4000);
}

function stopBreathing() {
  if (breathInterval) {
    clearInterval(breathInterval);
    breathInterval = null;
  }
  if (breathRing) {
    breathRing.classList.remove("is-active");
  }
  resetRescueBreathing();
}

function getJournalEntries() {
  try {
    return JSON.parse(localStorage.getItem(journalStorageKey) || "[]");
  } catch (error) {
    return [];
  }
}

function saveJournalEntries(entries) {
  localStorage.setItem(journalStorageKey, JSON.stringify(entries));
}

function formatJournalDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function renderJournalEntries() {
  const entries = [...getJournalEntries()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (journalCount) {
    journalCount.textContent = `${entries.length} ${entries.length === 1 ? "Eintrag" : "Einträge"}`;
  }

  if (!journalEntryList) return;

  if (!entries.length) {
    journalEntryList.innerHTML = '<div class="empty-state">Noch keine Einträge. Lass dir hier etwas Wichtiges oder Schönes von heute merken.</div>';
    return;
  }

  journalEntryList.innerHTML = entries.map((entry) => `
    <article class="journal-entry">
      <div class="journal-entry__header">
        <span class="journal-entry__date">${formatJournalDate(entry.createdAt)}</span>
        <div class="journal-entry__actions">
          <button class="entry-action" data-action="edit" data-id="${entry.id}">Bearbeiten</button>
          <button class="entry-action" data-action="delete" data-id="${entry.id}">Löschen</button>
        </div>
      </div>
      <p>${entry.text}</p>
    </article>
  `).join("");
}

function resetJournalEditor() {
  editingJournalId = null;
  if (journalTextarea) {
    journalTextarea.value = localStorage.getItem(journalDraftKey) || "";
  }
  if (journalSaveButton) {
    journalSaveButton.textContent = "Eintrag speichern";
  }
}

function saveJournalEntry() {
  if (!journalTextarea) return;

  const text = journalTextarea.value.trim();
  if (!text) return;

  const entries = getJournalEntries();
  if (editingJournalId) {
    const updatedEntries = entries.map((entry) => entry.id === editingJournalId ? { ...entry, text, updatedAt: new Date().toISOString() } : entry);
    saveJournalEntries(updatedEntries);
  } else {
    const newEntry = {
      id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      text,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    saveJournalEntries([newEntry, ...entries]);
  }

  localStorage.removeItem(journalDraftKey);
  journalTextarea.value = "";
  resetJournalEditor();
  renderJournalEntries();
}

function startJournalEdit(entryId) {
  const entry = getJournalEntries().find((item) => item.id === entryId);
  if (!entry || !journalTextarea) return;

  editingJournalId = entry.id;
  journalTextarea.value = entry.text;
  journalTextarea.focus();
  if (journalSaveButton) {
    journalSaveButton.textContent = "Änderung speichern";
  }
}

function deleteJournalEntry(entryId) {
  const entries = getJournalEntries().filter((entry) => entry.id !== entryId);
  saveJournalEntries(entries);
  if (editingJournalId === entryId) {
    resetJournalEditor();
  }
  renderJournalEntries();
}

const baseSteps = [
  { emoji: "☕", title: "Eine warme Tasse trinken", description: "Halte eine Tasse Tee oder Kakao in beiden Händen und nimm bewusst einen langsamen Schluck. Das macht den Moment etwas weicher.", footer: "Ein kleiner Schritt reicht – du musst nichts Großes schaffen." },
  { emoji: "🧸", title: "Ein Lieblingsstück nehmen", description: "Nimm ein Kuscheltier, ein Tuch oder einen Gegenstand, der dir Sicherheit gibt. Lass ihn kurz in deinen Händen ruhen.", footer: "Manchmal hilft schon ein vertrauter Gegenstand, den Raum ruhiger zu machen." },
  { emoji: "🌿", title: "Kurz raus an die Luft", description: "Gehe für eine Minute nach draußen oder an ein Fenster. Die frische Luft kann den Kopf etwas entlasten.", footer: "Auch ein kleiner Außenmoment kann den Druck lösen." },
  { emoji: "🫶", title: "Jemandem eine kurze Nachricht schreiben", description: "Schreibe nur ein paar Wörter: „Ich bin gerade nicht ganz bei mir.“ Das ist schon genug.", footer: "Nicht alles muss erklärt werden, um Hilfe zu bekommen." },
  { emoji: "🎧", title: "Ruhige Musik anmachen", description: "Wähle etwas Sanftes, Langsames oder Naturgeräusche. Lass das Geräusch einfach für einen Moment um dich sein.", footer: "Ein beruhigender Klang kann den Druck etwas abnehmen." },
  { emoji: "🕯️", title: "Ein Licht dimmen", description: "Schalte eine Lampe oder das Licht im Raum etwas weicher. Der Abend wird dadurch oft ruhiger und wärmer.", footer: "Weiches Licht kann den Raum sofort sanfter machen." },
  { emoji: "🧘", title: "Drei Atemzüge bewusst machen", description: "Atme langsam ein, halte kurz inne und lasse dann langsam wieder aus. Wiederhole das drei Mal.", footer: "Einfach nur langsamer zu werden ist schon ein großer Schritt." },
  { emoji: "📝", title: "Ein paar Worte aufschreiben", description: "Schreibe auf, was gerade in dir ist. Nicht perfekt, nicht schön – nur ehrlich und kurz.", footer: "Manchmal reicht es, etwas loszulassen." },
  { emoji: "🛋️", title: "Sich hinlegen und kurz ruhen", description: "Lege dich für ein paar Minuten hin, schließe die Augen oder stelle dir etwas Ruhiges vor.", footer: "Ruhe ist kein Versagen – sie ist ein Bedürfnis." },
  { emoji: "💛", title: "Dir selbst etwas Gutes sagen", description: "Sprich zu dir wie zu jemandem, den du sehr gern hast. Ein Satz reicht: „Ich bin gerade nicht allein.“", footer: "Deine eigene Stimme kann ein kleiner Anker sein." },
  { emoji: "🌙", title: "Eine ruhige Minute für dich schaffen", description: "Setze dich kurz an einen stillen Ort und nimm dir bewusst einen Moment Zeit, ohne etwas zu müssen.", footer: "Ruhe zählt nicht als „nichts tun“, sondern als Fürsorge." },
  { emoji: "🧺", title: "Etwas Kleines aufräumen", description: "Ordne einen kleinen Bereich, wie dein Tisch oder dein Bett, nur kurz. Das bringt Klarheit.", footer: "Kleine Ordnung kann innerlich viel leichter machen." },
  { emoji: "🍵", title: "Eine zweite Tasse trinken", description: "Wenn es dir gut tut, trinke noch etwas Warmes. Lass den Moment bewusst langsam werden.", footer: "Wärme kann ein kleines Sicherheitsgefühl bringen." },
  { emoji: "🌸", title: "Einen schönen Gegenstand anschauen", description: "Nimm dir kurz Zeit für etwas Schönes, das du magst – eine Blume, ein Bild oder ein liebes Objekt.", footer: "Schöne Dinge sind keine Kleinigkeit, sondern ein Halt." },
  { emoji: "🧵", title: "Mit den Händen etwas tun", description: "Stricken, kneten, falten oder einfach nur mit den Fingern etwas bewegen. Das kann helfen, den Kopf zu beruhigen.", footer: "Kleine Bewegungen können viel entlasten." },
  { emoji: "📷", title: "Ein Foto von etwas Schönem machen", description: "Mach ein Bild von einer Ecke, einem Licht oder einem kleinen Detail, das dir gefällt.", footer: "Manchmal reicht ein Blick auf etwas Angenehmes, um den Atem zu verlangsamen." },
  { emoji: "🪴", title: "Eine Pflanze anfassen", description: "Lass deine Finger kurz über ein Blatt oder über die Erde gehen. Das kann den Moment erden.", footer: "Natürliche Dinge bringen oft mehr Ruhe als gedacht." },
  { emoji: "🧁", title: "Etwas Kleines Gutes essen", description: "Wenn du magst, nimm dir einen kleinen Snack oder etwas, das dir gut tut und dich kurz aufrichtet.", footer: "Auch kleine Freuden können den Tag lindern." },
  { emoji: "🎵", title: "Eine Lieblingsmelodie hören", description: "Wähle einen Song, der dich an etwas Warmes oder Schönes erinnert.", footer: "Musik kann einen Raum für dich weich machen." },
  { emoji: "💬", title: "Nur einen Satz sagen", description: "Sag dir selbst oder jemandem einfach: „Ich brauche gerade einen Moment.“ Das reicht.", footer: "Ein klarer Satz kann oft mehr sein als ein langer Gedanke." },
  { emoji: "🛏️", title: "Das Bett frisch machen", description: "Stelle das Bett kurz auf und ziehe die Decke glatt. Das wirkt oft sofort etwas ruhiger.", footer: "Ein kleiner sichtbarer Abschluss bringt oft Frieden." },
  { emoji: "🚿", title: "Gesicht kurz mit Wasser waschen", description: "Ein kurzes Waschen des Gesichts kann dir helfen, wieder in den Tag zurückzukehren.", footer: "Frische Haut, frischer Geist – manchmal reicht das schon." },
  { emoji: "📚", title: "Ein paar Zeilen lesen", description: "Nimm ein Buch, einen Absatz oder eine kurze Seite und lies nur ein paar Zeilen bewusst.", footer: "Etwas Ruhiges zu lesen kann den Kopf entlasten." },
  { emoji: "🎨", title: "Einfach ein paar Linien malen", description: "Mach ein paar kleine Linien oder Formen – ohne Ziel, nur zum Spüren.", footer: "Nicht alles muss Bedeutung haben, um gut zu tun." },
  { emoji: "🧠", title: "Nur einen Gedanken benennen", description: "Nenne dir einen Gedanken, der gerade da ist: „Das ist gerade viel.“ Das hilft, ihn zu entlasten.", footer: "Etwas benennen ist oft schon ein erstes Loslassen." },
  { emoji: "🪞", title: "Kurz in den Spiegel schauen", description: "Schau dir selbst für einen Moment ruhig an. Lass dich einfach nur sehen.", footer: "Sich selbst wahrzunehmen ist ein feiner, stiller Schritt." },
  { emoji: "☁️", title: "An den Himmel denken", description: "Schau nach oben oder stelle dir einen weit offenen Himmel vor. Das kann den Raum etwas weiten.", footer: "Ein kleiner Blick nach oben kann den Druck lösen." },
  { emoji: "🫥", title: "Den Atem zählen", description: "Zähle langsam bis fünf beim Einatmen und bis sieben beim Ausatmen. Das ist genug.", footer: "Zählen kann den Atem wieder in ein ruhiges Muster bringen." },
  { emoji: "🌤️", title: "Einen Moment an die Sonne denken", description: "Stell dir etwas Warmes, Helles oder Freundliches vor. Lass es kurz in deinen Gedanken bleiben.", footer: "Ein freundlicher Gedanke kann den Raum weich machen." },
  { emoji: "🌈", title: "Ein kleines Versprechen an dich geben", description: "Sag dir: „Ich bleibe bei mir und mache nur einen kleinen Schritt.“ Das reicht völlig.", footer: "Kleine Versprechen sind oft die besten Anker." }
];

const swipeShuffleFlagKey = "anker-swipe-needs-shuffle";

window.addEventListener("pagehide", () => {
  localStorage.setItem(swipeShuffleFlagKey, "1");
});

function buildSwipeStacks() {
  return Array.from({ length: 500 }, () => {
    const shuffledSteps = [...baseSteps].sort(() => Math.random() - 0.5);
    return shuffledSteps.map((step) => ({ ...step }));
  });
}

let swipeStacks = buildSwipeStacks();
let swipeStackIndex = 0;
let swipeStepIndex = 0;

function renderSwipeStep() {
  const stack = swipeStacks[swipeStackIndex];
  const step = stack?.[swipeStepIndex];
  if (!step) return;

  const visibleStepNumber = (swipeStepIndex % 10) + 1;
  if (swipeCounter) swipeCounter.textContent = `${visibleStepNumber}/10`;
  if (swipeStackLabel) swipeStackLabel.textContent = `• Stapel ${swipeStackIndex + 1}/${swipeStacks.length}`;
  if (swipeEmoji) swipeEmoji.textContent = step.emoji;
  if (swipeTitle) swipeTitle.textContent = step.title;
  if (swipeDescription) swipeDescription.textContent = step.description;
  if (swipeFooter) swipeFooter.textContent = step.footer;
  if (swipeCard) {
    swipeCard.style.transform = "translateX(0)";
    swipeCard.style.opacity = "1";
  }
}

function resetSwipeState() {
  swipeStacks = buildSwipeStacks();
  swipeStackIndex = 0;
  swipeStepIndex = 0;
  renderSwipeStep();
}

function goToNextStep() {
  const currentStack = swipeStacks[swipeStackIndex];
  swipeStepIndex += 1;

  if (swipeStepIndex >= currentStack.length) {
    swipeStepIndex = 0;
    swipeStackIndex = (swipeStackIndex + 1) % swipeStacks.length;
  }

  renderSwipeStep();
}

if (swipeCard) {
  let startX = 0;

  swipeCard.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
  });

  swipeCard.addEventListener("pointerup", (event) => {
    const deltaX = event.clientX - startX;
    if (deltaX > 70) {
      swipeCard.style.transform = "translateX(14px)";
      swipeCard.style.opacity = "0.8";
      goToNextStep();
    } else if (deltaX < -70) {
      swipeCard.style.transform = "translateX(-14px)";
      swipeCard.style.opacity = "0.8";
      goToNextStep();
    }
  });
}

swipeActions.forEach((button) => {
  button.addEventListener("click", () => {
    goToNextStep();
    recordSkipPrompt();
  });
});

if (trustedPersonSelect) {
  trustedPersonSelect.addEventListener("change", (event) => {
    setSelectedTrustedPerson(event.target.value);
    updateSupportUi();
  });
}

if (markAnchorButton) {
  markAnchorButton.addEventListener("click", () => {
    const person = getSelectedTrustedPerson() || getAnchorTrustedPerson();
    if (person) {
      setAnchorTrustedPerson(person);
      updateSupportUi();
    }
  });
}

if (generateSupportMessageButton) {
  generateSupportMessageButton.addEventListener("click", () => {
    generateSupportMessage();
  });
}

if (copySupportMessageButton) {
  copySupportMessageButton.addEventListener("click", () => {
    copySupportMessage();
  });
}

if (rescueSupportGenerateButton) {
  rescueSupportGenerateButton.addEventListener("click", () => {
    generateSupportMessage();
    if (rescueSupportText) rescueSupportText.textContent = supportMessage;
  });
}

if (rescueSupportCopyButton) {
  rescueSupportCopyButton.addEventListener("click", () => {
    copySupportMessage();
  });
}

if (tipsSupportGenerateButton) {
  tipsSupportGenerateButton.addEventListener("click", () => {
    generateSupportMessage();
    if (tipsSupportText) tipsSupportText.textContent = supportMessage;
  });
}

if (tipsSupportCopyButton) {
  tipsSupportCopyButton.addEventListener("click", () => {
    copySupportMessage();
  });
}

updateTrustedPersonSelectors();
updateSupportUi();

if (localStorage.getItem(swipeShuffleFlagKey) === "1") {
  resetSwipeState();
  localStorage.removeItem(swipeShuffleFlagKey);
} else {
  renderSwipeStep();
}

const weatherIcons = {
  0: "☀️",
  1: "🌤️",
  2: "⛅",
  3: "☁️",
  45: "🌫️",
  48: "🌫️",
  51: "🌦️",
  53: "🌦️",
  55: "🌦️",
  61: "🌧️",
  63: "🌧️",
  65: "🌧️",
  71: "🌨️",
  73: "🌨️",
  75: "🌨️",
  80: "🌦️",
  81: "🌦️",
  82: "🌦️",
  95: "⛈️",
  96: "⛈️",
  99: "⛈️"
};

function getWeatherIcon(code, isDay) {
  const icon = weatherIcons[code] || "🌦️";
  if (code === 0 && !isDay) return "🌙";
  return icon;
}

async function updateWeather() {
  if (!weatherLabel) return;

  weatherLabel.textContent = "Lade Wetter…";

  const fallbackLat = 53.5511;
  const fallbackLon = 9.9937;

  const setWeatherLabel = (city, temp, code, isDay) => {
    const icon = getWeatherIcon(code, isDay);
    weatherLabel.textContent = `${city} • ${temp}°C ${icon}`;
  };

  try {
    let lat = fallbackLat;
    let lon = fallbackLon;

    if (navigator.geolocation) {
      try {
        const position = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: false,
            timeout: 6000,
            maximumAge: 15 * 60 * 1000
          });
        });
        lat = position.coords.latitude;
        lon = position.coords.longitude;
      } catch {
        // Fallback to Hamburg if location access is blocked or unavailable.
      }
    }

    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=Europe/Berlin`);
    if (!response.ok) {
      throw new Error("Weather request failed");
    }

    const data = await response.json();
    const current = data.current;
    const temp = Math.round(current?.temperature_2m ?? 0);
    const code = current?.weather_code;
    const isDay = current?.is_day ?? 1;

    if (lat === fallbackLat && lon === fallbackLon) {
      setWeatherLabel("Hamburg", temp, code, isDay);
    } else {
      setWeatherLabel("Aktuell", temp, code, isDay);
    }
  } catch {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${fallbackLat}&longitude=${fallbackLon}&current=temperature_2m,weather_code&timezone=Europe/Berlin`);
      if (!response.ok) {
        throw new Error("Weather fallback failed");
      }

      const data = await response.json();
      const current = data.current;
      const temp = Math.round(current?.temperature_2m ?? 0);
      setWeatherLabel("Hamburg", temp, current?.weather_code, current?.is_day ?? 1);
    } catch {
      setWeatherLabel("Hamburg", 18, 3, 1);
    }
  }
}

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.querySelector(".theme-toggle__icon").textContent = isDark ? "🌙" : "☀️";
  }
  localStorage.setItem("anker-theme", isDark ? "dark" : "light");
}

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === `${name}Screen`);
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.screen === name);
  });
}

function openRescuePopup() {
  if (rescuePopupOverlay) {
    rescuePopupOverlay.classList.remove("hidden");
  }
}

function closeRescuePopup() {
  if (rescuePopupOverlay) {
    rescuePopupOverlay.classList.add("hidden");
  }
}

navItems.forEach((item) => {
  item.addEventListener("click", () => showScreen(item.dataset.screen));
});

if (rescueButton) {
  rescueButton.addEventListener("click", () => {
    openRescuePopup();
  });
}

if (rescuePopupClose) {
  rescuePopupClose.addEventListener("click", closeRescuePopup);
}

if (rescuePopupDismissButton) {
  rescuePopupDismissButton.addEventListener("click", closeRescuePopup);
}

if (rescuePopupGoButton) {
  rescuePopupGoButton.addEventListener("click", () => {
    closeRescuePopup();
    showScreen("rescue");
  });
}

if (rescuePopupOverlay) {
  rescuePopupOverlay.addEventListener("click", (event) => {
    if (event.target === rescuePopupOverlay) {
      closeRescuePopup();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeRescuePopup();
  }
});

function updateUserName(name) {
  const displayName = name?.trim() || "du";
  if (userNameDisplay) {
    userNameDisplay.textContent = displayName;
  }
  localStorage.setItem("anker-user-name", displayName);
}

function showNameEntry() {
  if (nameEntryOverlay) {
    nameEntryOverlay.classList.remove("hidden");
  }
}

function hideNameEntry() {
  if (nameEntryOverlay) {
    nameEntryOverlay.classList.add("hidden");
  }
}

function showNameStep() {
  if (nameEntryStep) {
    nameEntryStep.classList.remove("hidden");
  }
  if (trustedPeopleStep) {
    trustedPeopleStep.classList.add("hidden");
  }
  if (nameInput) {
    nameInput.focus();
  }
}

function showTrustedPeopleStep() {
  if (trustedPeopleStep) {
    trustedPeopleStep.classList.remove("hidden");
  }
  if (nameEntryStep) {
    nameEntryStep.classList.add("hidden");
  }
  renderTrustedPeople();
  if (trustedPersonInput) {
    trustedPersonInput.focus();
  }
}

function getTrustedPeople() {
  try {
    const parsed = JSON.parse(localStorage.getItem(trustedPeopleStorageKey) || "[]");
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function getSelectedTrustedPerson() {
  return localStorage.getItem(selectedTrustedPersonKey) || "";
}

function getAnchorTrustedPerson() {
  return localStorage.getItem(anchorTrustedPersonKey) || "";
}

function setSelectedTrustedPerson(name) {
  localStorage.setItem(selectedTrustedPersonKey, name);
  updateTrustedPersonSelectors();
}

function setAnchorTrustedPerson(name) {
  localStorage.setItem(anchorTrustedPersonKey, name);
  updateTrustedPersonSelectors();
}

function buildSupportMessage(personName = getSelectedTrustedPerson()) {
  const cleanName = personName?.trim();
  const templates = [
    cleanName ? `Ich brauche gerade einen ruhigen Moment mit dir, ${cleanName}.` : "Ich brauche gerade einen ruhigen Moment mit dir.",
    cleanName ? `Ich möchte gerade nicht allein sein und brauche ein bisschen Nähe, ${cleanName}.` : "Ich möchte gerade nicht allein sein und brauche ein bisschen Nähe.",
    cleanName ? `Könntest du gerade kurz bei mir bleiben, ${cleanName}?` : "Könntest du gerade kurz bei mir bleiben?",
    cleanName ? `Ich bin gerade etwas überladen und würde mich über deine Nähe freuen, ${cleanName}.` : "Ich bin gerade etwas überladen und würde mich über deine Nähe freuen.",
    cleanName ? `Ich würde es gerade schön finden, wenn du kurz an mich denkst, ${cleanName}.` : "Ich würde es gerade schön finden, wenn du kurz an mich denkst.",
    cleanName ? `Ich brauche gerade einen kleinen Halt und denke an dich, ${cleanName}.` : "Ich brauche gerade einen kleinen Halt und denke an dich.",
    cleanName ? `Kannst du mich gerade ein bisschen begleiten, ${cleanName}?` : "Kannst du mich gerade ein bisschen begleiten?",
    cleanName ? `Ich brauche gerade etwas Sanftes und würde mich über dich freuen, ${cleanName}.` : "Ich brauche gerade etwas Sanftes und würde mich über dich freuen.",
    cleanName ? `Ich würde gerade gern einen ruhigen Moment mit dir teilen, ${cleanName}.` : "Ich würde gerade gern einen ruhigen Moment mit dir teilen.",
    cleanName ? `Es wäre gerade schön, wenn du kurz bei mir wärst, ${cleanName}.` : "Es wäre gerade schön, wenn du kurz bei mir wärst.",
    cleanName ? `Ich bin gerade nicht ganz bei mir und brauche deine ruhige Gegenwart, ${cleanName}.` : "Ich bin gerade nicht ganz bei mir und brauche deine ruhige Gegenwart.",
    cleanName ? `Denkst du gerade kurz an mich, ${cleanName}?` : "Denkst du gerade kurz an mich?",
    cleanName ? `Ich würde mich gerade über deinen Atem und deine Nähe freuen, ${cleanName}.` : "Ich würde mich gerade über deinen Atem und deine Nähe freuen.",
    cleanName ? `Ich brauche gerade ein kleines bisschen Wärme von dir, ${cleanName}.` : "Ich brauche gerade ein kleines bisschen Wärme von dir.",
    cleanName ? `Ich stelle gerade fest, dass ich dich gerade gern bei mir hätte, ${cleanName}.` : "Ich stelle gerade fest, dass ich dich gerade gern bei mir hätte.",
    cleanName ? `Kannst du mir gerade ein wenig Sicherheit geben, ${cleanName}?` : "Kannst du mir gerade ein wenig Sicherheit geben?",
    cleanName ? `Ich wollte dir nur sagen, dass ich gerade einen ruhigen Gedanken an dich habe, ${cleanName}.` : "Ich wollte dir nur sagen, dass ich gerade einen ruhigen Gedanken an dich habe.",
    cleanName ? `Ich brauche gerade einen Moment, in dem ich nicht ganz alleine bin, ${cleanName}.` : "Ich brauche gerade einen Moment, in dem ich nicht ganz alleine bin.",
    cleanName ? `Es wäre gerade schön, wenn du kurz da wärest, ${cleanName}.` : "Es wäre gerade schön, wenn du kurz da wärest.",
    cleanName ? `Ich bin gerade etwas still und würde mich über deine Anwesenheit freuen, ${cleanName}.` : "Ich bin gerade etwas still und würde mich über deine Anwesenheit freuen.",
    cleanName ? `Könntest du mir gerade eine kleine ruhige Nachricht schicken, ${cleanName}?` : "Könntest du mir gerade eine kleine ruhige Nachricht schicken?",
    cleanName ? `Ich brauche gerade einen sanften Gedanken von dir, ${cleanName}.` : "Ich brauche gerade einen sanften Gedanken von dir.",
    cleanName ? `Ich würde mich gerade über ein wenig Trost freuen, ${cleanName}.` : "Ich würde mich gerade über ein wenig Trost freuen.",
    cleanName ? `Kannst du mich gerade bewusst nicht alleine lassen, ${cleanName}?` : "Kannst du mich gerade bewusst nicht alleine lassen?",
    cleanName ? `Ich brauche gerade einen ruhigen Anker in dir, ${cleanName}.` : "Ich brauche gerade einen ruhigen Anker in dir.",
    cleanName ? `Ich bin gerade etwas angespannt und würde dich gern kurz bei mir haben, ${cleanName}.` : "Ich bin gerade etwas angespannt und würde dich gern kurz bei mir haben.",
    cleanName ? `Es wäre gerade gut, wenn du mich kurz spüren lässt, dass ich nicht allein bin, ${cleanName}.` : "Es wäre gerade gut, wenn du mich kurz spüren lässt, dass ich nicht allein bin.",
    cleanName ? `Ich hätte gerade gern einen stillen Moment mit dir, ${cleanName}.` : "Ich hätte gerade gern einen stillen Moment mit dir.",
    cleanName ? `Ich schaffe es gerade nicht, alles allein zu tragen, ${cleanName}.` : "Ich schaffe es gerade nicht, alles allein zu tragen.",
    cleanName ? `Wäre es okay, wenn ich dich gerade kurz um etwas Nähe bitte, ${cleanName}?` : "Wäre es okay, wenn ich dich gerade kurz um etwas Nähe bitte?",
    cleanName ? `Ich möchte gerade nicht viel sagen, aber ich brauche dich, ${cleanName}.` : "Ich möchte gerade nicht viel sagen, aber ich brauche dich.",
    cleanName ? `Ich bräuchte gerade einen leisen Gedanken von dir, ${cleanName}.` : "Ich bräuchte gerade einen leisen Gedanken von dir.",
    cleanName ? `Es tut gerade gut, wenn du kurz da bist, ${cleanName}.` : "Es tut gerade gut, wenn du kurz da bist.",
    cleanName ? `Ich brauche gerade etwas, das mich ein wenig weich macht, ${cleanName}.` : "Ich brauche gerade etwas, das mich ein wenig weich macht.",
    cleanName ? `Ich würde mich gerade über ein ruhiges Wort von dir freuen, ${cleanName}.` : "Ich würde mich gerade über ein ruhiges Wort von dir freuen.",
    cleanName ? `Könntest du mir gerade einen kleinen Moment schenken, ${cleanName}?` : "Könntest du mir gerade einen kleinen Moment schenken?",
    cleanName ? `Ich brauche gerade einen langsamen, warmen Gedanken an dich, ${cleanName}.` : "Ich brauche gerade einen langsamen, warmen Gedanken an dich.",
    cleanName ? `Vielleicht reicht es gerade, wenn du kurz an mich denkst, ${cleanName}.` : "Vielleicht reicht es gerade, wenn du kurz an mich denkst.",
    cleanName ? `Ich bin gerade ganz still und würde dich gern kurz spüren, ${cleanName}.` : "Ich bin gerade ganz still und würde dich gern kurz spüren.",
    cleanName ? `Ich brauche gerade etwas Licht in meinem Gedankenraum, ${cleanName}.` : "Ich brauche gerade etwas Licht in meinem Gedankenraum.",
    cleanName ? `Ich habe heute gerade ein bisschen mehr Nähe gebraucht, ${cleanName}.` : "Ich habe heute gerade ein bisschen mehr Nähe gebraucht.",
    cleanName ? `Ich wäre gerade froh über deine ruhige Stimme, ${cleanName}.` : "Ich wäre gerade froh über deine ruhige Stimme.",
    cleanName ? `Könntest du mich gerade kurz erinnern, dass ich nicht allein bin, ${cleanName}?` : "Könntest du mich gerade kurz erinnern, dass ich nicht allein bin?",
    cleanName ? `Ich brauche gerade einen vorsichtigen, sanften Gedanken von dir, ${cleanName}.` : "Ich brauche gerade einen vorsichtigen, sanften Gedanken von dir.",
    cleanName ? `Kannst du gerade einen kleinen Raum für mich machen, ${cleanName}?` : "Kannst du gerade einen kleinen Raum für mich machen?",
    cleanName ? `Ich würde mich gerade über eine ruhige Nachricht von dir freuen, ${cleanName}.` : "Ich würde mich gerade über eine ruhige Nachricht von dir freuen.",
    cleanName ? `Ich brauche gerade ein wenig von deiner Wärme, ${cleanName}.` : "Ich brauche gerade ein wenig von deiner Wärme.",
    cleanName ? `Es wäre gerade schön, wenn du mich kurz verstehen würdest, ${cleanName}.` : "Es wäre gerade schön, wenn du mich kurz verstehen würdest.",
    cleanName ? `Ich brauche gerade eine kleine Erinnerung daran, dass du da bist, ${cleanName}.` : "Ich brauche gerade eine kleine Erinnerung daran, dass du da bist.",
    cleanName ? `Ich bin gerade etwas empfindlich und würde mich über dich freuen, ${cleanName}.` : "Ich bin gerade etwas empfindlich und würde mich über dich freuen.",
    cleanName ? `Könntest du kurz an meiner Seite bleiben, ${cleanName}?` : "Könntest du kurz an meiner Seite bleiben?",
    cleanName ? `Ich brauche gerade einen kleinen, ruhigen Ort in dir, ${cleanName}.` : "Ich brauche gerade einen kleinen, ruhigen Ort in dir.",
    cleanName ? `Es wäre gerade tröstlich, wenn du kurz bei mir wärst, ${cleanName}.` : "Es wäre gerade tröstlich, wenn du kurz bei mir wärst.",
    cleanName ? `Ich würde mich gerade über deine Nähe freuen, ${cleanName}.` : "Ich würde mich gerade über deine Nähe freuen.",
    cleanName ? `Ich möchte gerade etwas weniger allein sein, ${cleanName}.` : "Ich möchte gerade etwas weniger allein sein.",
    cleanName ? `Könntest du mir gerade sagen, dass alles ein wenig leichter werden kann, ${cleanName}?` : "Könntest du mir gerade sagen, dass alles ein wenig leichter werden kann?",
    cleanName ? `Ich brauche gerade eine stille Erinnerung an deine Güte, ${cleanName}.` : "Ich brauche gerade eine stille Erinnerung an deine Güte.",
    cleanName ? `Es wäre schön, wenn du mich heute ein kleines Stück begleiten würdest, ${cleanName}.` : "Es wäre schön, wenn du mich heute ein kleines Stück begleiten würdest.",
    cleanName ? `Ich habe gerade mehr Ruhe gebraucht und denke an dich, ${cleanName}.` : "Ich habe gerade mehr Ruhe gebraucht und denke an dich.",
    cleanName ? `Könntest du mich gerade freundlich an dich erinnern, ${cleanName}?` : "Könntest du mich gerade freundlich an dich erinnern?",
    cleanName ? `Ich brauche gerade etwas, das mich aufrichtet, ${cleanName}.` : "Ich brauche gerade etwas, das mich aufrichtet.",
    cleanName ? `Ich hätte gerade gern einen kleinen, warmen Gedanken von dir, ${cleanName}.` : "Ich hätte gerade gern einen kleinen, warmen Gedanken von dir.",
    cleanName ? `Ich brauche gerade diese ruhige Form von Nähe, ${cleanName}.` : "Ich brauche gerade diese ruhige Form von Nähe.",
    cleanName ? `Könntest du gerade kurz mit mir still sein, ${cleanName}?` : "Könntest du gerade kurz mit mir still sein?",
    cleanName ? `Ich würde mich gerade über deine ruhige Präsenz freuen, ${cleanName}.` : "Ich würde mich gerade über deine ruhige Präsenz freuen.",
    cleanName ? `Ich brauche gerade einen leichten, warmen Halt in dir, ${cleanName}.` : "Ich brauche gerade einen leichten, warmen Halt in dir.",
    cleanName ? `Ich möchte gerade nicht ganz allein mit dem sein, was in mir ist, ${cleanName}.` : "Ich möchte gerade nicht ganz allein mit dem sein, was in mir ist.",
    cleanName ? `Es wäre gerade schön, wenn du kurz zu mir halten würdest, ${cleanName}.` : "Es wäre gerade schön, wenn du kurz zu mir halten würdest.",
    cleanName ? `Ich brauche gerade die Erinnerung, dass ich geliebt werde, ${cleanName}.` : "Ich brauche gerade die Erinnerung, dass ich geliebt werde.",
    cleanName ? `Wäre es möglich, dass du mich gerade kurz begleitest, ${cleanName}?` : "Wäre es möglich, dass du mich gerade kurz begleitest?"
  ];
  return templates[Math.floor(Math.random() * templates.length)];
}

function updateTrustedPersonSelectors() {
  const people = getTrustedPeople();
  const selectedPerson = getSelectedTrustedPerson();
  const anchorPerson = getAnchorTrustedPerson();
  const options = ["", ...people];

  [trustedPersonSelect].forEach((select) => {
    if (!select) return;
    select.innerHTML = "";
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Niemand ausgewählt";
    select.appendChild(defaultOption);

    people.forEach((person) => {
      const option = document.createElement("option");
      option.value = person;
      option.textContent = person;
      select.appendChild(option);
    });

    const valueToSelect = selectedPerson || anchorPerson || "";
    if (valueToSelect) {
      select.value = valueToSelect;
    }
  });
}

function updateSupportUi() {
  const selectedPerson = getSelectedTrustedPerson();
  const anchorPerson = getAnchorTrustedPerson();
  const moodValue = Number(moodSlider?.value || 6);
  const isLowMood = moodValue <= 4;

  if (supportMessageText) {
    supportMessage = supportMessage || buildSupportMessage(selectedPerson);
    supportMessageText.textContent = supportMessage;
  }
  if (supportStatusText) {
    if (anchorPerson) {
      supportStatusText.textContent = `Heute mein Anker: ${anchorPerson}`;
    } else if (selectedPerson) {
      supportStatusText.textContent = `Heute mit ${selectedPerson} teilen`;
    } else {
      supportStatusText.textContent = isLowMood ? "Wenn es gerade schwer wird, ist ein ruhiger Satz oft ein guter erster Schritt." : "Wähle eine vertraute Person oder lass den Satz generieren.";
    }
  }
  if (supportBadge) {
    supportBadge.textContent = anchorPerson ? "Heute mein Anker" : "Nähe";
  }
  if (supportCard) {
    supportCard.classList.toggle("is-urgent", isLowMood);
  }
  if (rescueSupportText) {
    rescueSupportText.textContent = anchorPerson
      ? `Vielleicht möchtest du gerade ${anchorPerson} schreiben.`
      : selectedPerson
        ? `Vielleicht möchtest du gerade ${selectedPerson} schreiben.`
        : "Vielleicht möchtest du gerade jemandem schreiben, der dir vertraut ist.";
  }
  if (tipsSupportText) {
    tipsSupportText.textContent = anchorPerson
      ? `Vielleicht hilft es dir gerade, ${anchorPerson} einen kurzen Satz zu schicken.`
      : selectedPerson
        ? `Vielleicht hilft es dir gerade, ${selectedPerson} einen kurzen Satz zu schicken.`
        : "Vielleicht hilft es dir gerade, jemandem einen ruhigen Satz zu schicken.";
  }
}

function generateSupportMessage(force = true) {
  supportMessage = buildSupportMessage(force ? getSelectedTrustedPerson() : "");
  if (supportMessageText) supportMessageText.textContent = supportMessage;
  if (supportStatusText) supportStatusText.textContent = "Neuer Text vorbereitet.";
  if (rescueSupportText) rescueSupportText.textContent = supportMessage;
  if (tipsSupportText) tipsSupportText.textContent = supportMessage;
  return supportMessage;
}

function copySupportMessage(targetText = supportMessage) {
  const messageToCopy = targetText || supportMessage || generateSupportMessage();
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(messageToCopy).catch(() => {
      if (supportStatusText) supportStatusText.textContent = "Kopieren war nicht möglich.";
    });
  }
  if (supportStatusText) {
    supportStatusText.textContent = "Text kopiert.";
  }
}

function recordSkipPrompt() {
  skipPromptCount += 1;
  localStorage.setItem(skipPromptCountKey, String(skipPromptCount));
  if (tipsSupportPrompt && skipPromptCount >= 10) {
    tipsSupportPrompt.classList.remove("hidden");
    if (!supportMessage) {
      generateSupportMessage();
    }
    if (tipsSupportText) {
      tipsSupportText.textContent = supportMessage || buildSupportMessage(getSelectedTrustedPerson() || getAnchorTrustedPerson());
    }
  }
}

function saveTrustedPeople(people) {
  localStorage.setItem(trustedPeopleStorageKey, JSON.stringify(people));
}

function renderTrustedPeople(container = trustedPeopleList, emptyMessage = 'Noch keine vertrauten Personen hinzugefügt.') {
  const people = getTrustedPeople();
  if (!container) return;

  if (people.length === 0) {
    container.innerHTML = `<p class="trusted-people-empty">${emptyMessage}</p>`;
    return;
  }

  container.innerHTML = people
    .map((person, index) => `
      <button class="trusted-person-chip" type="button" data-index="${index}">
        <span>${person}</span>
        <span aria-hidden="true">×</span>
      </button>
    `)
    .join("");
}

function addTrustedPerson(personName) {
  const cleanedName = personName.trim();
  if (!cleanedName) return;

  const people = getTrustedPeople();
  if (!people.includes(cleanedName)) {
    people.push(cleanedName);
  }
  saveTrustedPeople(people);
  renderTrustedPeople();
  updateTrustedPersonSelectors();
  if (!getSelectedTrustedPerson() && people.length > 0) {
    setSelectedTrustedPerson(people[0]);
  }
  if (trustedPersonInput) {
    trustedPersonInput.value = "";
    trustedPersonInput.focus();
  }
}

function removeTrustedPerson(index) {
  const people = getTrustedPeople();
  people.splice(index, 1);
  saveTrustedPeople(people);
  renderTrustedPeople();
  updateTrustedPersonSelectors();

  const selectedPerson = getSelectedTrustedPerson();
  if (selectedPerson && !people.includes(selectedPerson)) {
    setSelectedTrustedPerson(people[0] || "");
  }

  const anchorPerson = getAnchorTrustedPerson();
  if (anchorPerson && !people.includes(anchorPerson)) {
    setAnchorTrustedPerson(people[0] || "");
  }
}

function finishOnboarding() {
  localStorage.setItem(onboardingCompleteKey, "true");
  hideNameEntry();
  if (settingsMenu) {
    settingsMenu.classList.add("hidden");
  }
}

function openSettings() {
  if (settingsMenu) {
    settingsMenu.classList.remove("hidden");
    if (settingsTrustedPeopleList) {
      renderTrustedPeople(settingsTrustedPeopleList, 'Noch keine vertrauten Personen gespeichert.');
    }
    if (settingsTrustedPersonInput) {
      settingsTrustedPersonInput.focus();
    }
    if (settingsButton) {
      settingsButton.setAttribute("aria-expanded", "true");
    }
  }
}

function closeSettings() {
  if (settingsMenu) {
    settingsMenu.classList.add("hidden");
  }
  if (settingsButton) {
    settingsButton.setAttribute("aria-expanded", "false");
  }
}

function resetOnboarding() {
  localStorage.removeItem("anker-user-name");
  localStorage.removeItem(onboardingCompleteKey);
  localStorage.removeItem(trustedPeopleStorageKey);
  localStorage.removeItem("anker-mood");
  if (nameInput) {
    nameInput.value = "";
  }
  if (trustedPersonInput) {
    trustedPersonInput.value = "";
  }
  if (settingsTrustedPersonInput) {
    settingsTrustedPersonInput.value = "";
  }
  updateUserName("du");
  showNameStep();
  showNameEntry();
  closeSettings();
}

const savedName = localStorage.getItem("anker-user-name");
const onboardingComplete = localStorage.getItem(onboardingCompleteKey) === "true";

if (savedName && onboardingComplete) {
  updateUserName(savedName);
  hideNameEntry();
} else {
  updateUserName(savedName || "du");
  if (savedName) {
    if (nameInput) {
      nameInput.value = savedName;
    }
    showTrustedPeopleStep();
  } else {
    showNameStep();
  }
  showNameEntry();
}

if (nameEntryForm) {
  nameEntryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const enteredName = nameInput?.value || "";
    updateUserName(enteredName);
    showTrustedPeopleStep();
  });
}

if (trustedPeopleForm) {
  trustedPeopleForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTrustedPerson(trustedPersonInput?.value || "");
  });
}

if (trustedPeopleList) {
  trustedPeopleList.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-index]");
    if (!chip) return;
    removeTrustedPerson(Number(chip.dataset.index));
  });
}

if (settingsTrustedPeopleList) {
  settingsTrustedPeopleList.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-index]");
    if (!chip) return;
    removeTrustedPerson(Number(chip.dataset.index));
    renderTrustedPeople(settingsTrustedPeopleList, 'Noch keine vertrauten Personen gespeichert.');
  });
}

if (trustedPeopleSkipButton) {
  trustedPeopleSkipButton.addEventListener("click", () => {
    saveTrustedPeople([]);
    finishOnboarding();
  });
}

if (trustedPeopleFinishButton) {
  trustedPeopleFinishButton.addEventListener("click", () => {
    saveTrustedPeople(getTrustedPeople());
    finishOnboarding();
  });
}

if (settingsButton) {
  settingsButton.addEventListener("click", () => {
    if (settingsMenu?.classList.contains("hidden")) {
      openSettings();
    } else {
      closeSettings();
    }
  });
}

if (settingsCloseButton) {
  settingsCloseButton.addEventListener("click", closeSettings);
}

if (settingsTrustedPeopleForm) {
  settingsTrustedPeopleForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTrustedPerson(settingsTrustedPersonInput?.value || "");
    renderTrustedPeople(settingsTrustedPeopleList, 'Noch keine vertrauten Personen gespeichert.');
  });
}

if (resetOnboardingButton) {
  resetOnboardingButton.addEventListener("click", resetOnboarding);
}

if (settingsMenu) {
  settingsMenu.addEventListener("click", (event) => {
    if (event.target === settingsMenu) {
      closeSettings();
    }
  });
}

const savedMood = Number(localStorage.getItem("anker-mood") || 6);
if (moodSlider && sliderValue) {
  moodSlider.value = savedMood;
  sliderValue.textContent = `${savedMood}/10`;

  moodSlider.addEventListener("input", (event) => {
    const value = event.target.value;
    sliderValue.textContent = `${value}/10`;
    localStorage.setItem("anker-mood", value);
    updateSupportUi();
  });
}

quickHelpButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    if (action === "breathe") {
      startBreathing();
    } else if (action === "pause") {
      stopBreathing();
    } else if (action === "write") {
      showScreen("progress");
      if (journalTextarea) {
        journalTextarea.focus();
      }
    }
  });
});

checkinChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const selection = chip.dataset.state;
    localStorage.setItem(getCheckInKey(getTodayKey()), selection);
    renderCheckinState();
  });
});

applyDailyContent();

if (journalTextarea) {
  journalTextarea.addEventListener("input", () => {
    localStorage.setItem(journalDraftKey, journalTextarea.value);
  });
}

if (journalSaveButton) {
  journalSaveButton.addEventListener("click", saveJournalEntry);
}

if (journalClearButton) {
  journalClearButton.addEventListener("click", () => {
    resetJournalEditor();
    if (journalTextarea) {
      journalTextarea.value = "";
      localStorage.removeItem(journalDraftKey);
    }
  });
}

if (journalEntryList) {
  journalEntryList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const entryId = button.dataset.id;
    if (button.dataset.action === "edit") {
      startJournalEdit(entryId);
    } else if (button.dataset.action === "delete") {
      deleteJournalEntry(entryId);
    }
  });
}

if (rescueBreathCircle) {
  rescueBreathCircle.addEventListener("click", toggleRescueBreathing);
  rescueBreathCircle.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleRescueBreathing();
    }
  });
}

if (rescueControlButton) {
  rescueControlButton.addEventListener("click", toggleRescueBreathing);
}

renderJournalEntries();
resetJournalEditor();
resetRescueBreathing();
updateWeather().catch(() => {});

const savedTheme = localStorage.getItem("anker-theme") || "light";
applyTheme(savedTheme === "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);
  });
}
