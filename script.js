/* ==========================================================
   CLIENT CONTENT CONFIGURATION
   Edit this single object to customize for any Hindu wedding client.
   ========================================================== */
const WEDDING_CONFIG = {
  groomName: "Karthik Krishnan",
  brideName: "Devika Nair",
  groomShortName: "KARTHIK",
  brideShortName: "DEVIKA",
  coupleMonogram: "K & D",
  coverFamiliesLine:
    "The Krishnan and Nair families<br>cordially request your presence<br>at the",
  coverEventType: "HINDU MARRIAGE",
  coverDateFormatted: "24 &nbsp;|&nbsp; Jan &nbsp;|&nbsp; 2027",
  coverVenueUpper: "KUMARAKOM LAKE RESORT",
  coverCeremonyNote:
    "Muhurtham: 10:15am till 11:30am<br>Ceremony thereafter, followed by sadya",
  groomParents: "Mr. Krishnan Unni<br>&amp; Mrs. Suma Krishnan",
  groomAddress: "Sreeragam House<br>Thrissur, Kerala",
  brideParents: "Mr. Gopalakrishnan Nair<br>&amp; Mrs. Geetha Nair",
  brideAddress: "Lakshmi Nivas<br>Palakkad, Kerala",
  groomSiblings: "Lakshmi Krishnan",
  brideSiblings: "Aravind Nair",
  blessingsOf: "Our Beloved Family &amp; Well-wishers",
  weddingDay: "Sunday,",
  weddingDate: "24 January 2027",
  ceremonyTitle: "Muhurtham (Thalikettu)",
  ceremonyTime: "10:15 AM – 11:30 AM",
  // ISO timestamp in IST (+05:30) for the live countdown & calendar events
  eventStartIso: "2027-01-24T10:15:00+05:30",
  eventEndIso: "2027-01-24T13:30:00+05:30",
  venueName: "Kumarakom Lake Resort",
  venueAddress: "Vayitharamattom, Kumarakom, Kottayam, Kerala 686563",
  mapsQuery: "Kumarakom Lake Resort, Kumarakom, Kottayam, Kerala 686563",
  footerBrand: "SHUBH VIVAH • © 2027",
  defaultWishes: [
    {
      name: "Aarav",
      message: "Wishing you both a lifetime of love, harmony, and joy!",
      createdAt: Date.now() - 2 * 60 * 60 * 1000,
    },
    {
      name: "Nandini",
      message: "May Lord Guruvayurappan bless your new beginning together.",
      createdAt: Date.now() - 5 * 60 * 60 * 1000,
    },
  ],
};

const STORAGE_KEY = "hindu_wedding_wishes_v1";

/* ==================== HYDRATE CONTENT ==================== */
function hydrateContent() {
  const fields = document.querySelectorAll("[data-field]");
  fields.forEach((el) => {
    const key = el.getAttribute("data-field");
    if (key === "coupleNames") {
      el.textContent = `${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`;
      return;
    }
    if (WEDDING_CONFIG[key] !== undefined) {
      el.innerHTML = WEDDING_CONFIG[key];
    }
  });

  document.title = `Wedding Invitation | ${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    WEDDING_CONFIG.mapsQuery
  )}`;
  document.getElementById("directions-link").href = mapsUrl;

  const gcalDates = `${toUtcCompact(WEDDING_CONFIG.eventStartIso)}/${toUtcCompact(
    WEDDING_CONFIG.eventEndIso
  )}`;
  const gcalParams = new URLSearchParams({
    action: "TEMPLATE",
    text: `Wedding of ${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`,
    dates: gcalDates,
    details: `${WEDDING_CONFIG.ceremonyTitle} (${WEDDING_CONFIG.ceremonyTime}). We warmly invite you to shower your blessings.`,
    location: `${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`,
  });
  document.getElementById(
    "gcal-link"
  ).href = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;
}

function toUtcCompact(isoString) {
  return new Date(isoString)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

/* ==================== DOOR INTRO & NATIVE SCROLL FLOW ==================== */
const coverSection = document.getElementById("cover-section");
const heroSection = document.getElementById("hero");
const doorsStage = document.getElementById("doors-stage");
const tapOpenBtn = document.getElementById("tap-open-btn");
const scrollEnterBtn = document.getElementById("scroll-enter-btn");
const skipBtn = document.getElementById("skip-btn");
const floatingControls = document.getElementById("floating-controls");
const replayBtn = document.getElementById("replay-btn");
const navReplayBtn = document.getElementById("nav-replay-btn");
const scrollNextBtn = document.getElementById("scroll-next-btn");

let doorFadeTimer = null;
let doorGoneTimer = null;
let isDoorsOpen = false;

function handleTapToOpen() {
  if (isDoorsOpen) return;
  isDoorsOpen = true;

  // Start gentle music on user tap, swing doors open, then fade out and remove doors completely
  startMusic();
  coverSection.classList.add("doors-open");

  clearTimeout(doorFadeTimer);
  clearTimeout(doorGoneTimer);

  doorFadeTimer = setTimeout(() => {
    doorsStage.classList.add("is-fading");
    document.body.style.overflow = "";
  }, 1150);

  doorGoneTimer = setTimeout(() => {
    doorsStage.classList.add("is-gone");
  }, 1750);
}

function skipToSecondPage() {
  clearTimeout(doorFadeTimer);
  clearTimeout(doorGoneTimer);
  isDoorsOpen = true;
  coverSection.classList.add("doors-open");
  doorsStage.classList.add("is-fading", "is-gone");
  document.body.style.overflow = "";
  startMusic();
}

function replayInvitation() {
  closeNavDrawer();
  clearTimeout(doorFadeTimer);
  clearTimeout(doorGoneTimer);
  isDoorsOpen = false;
  floatingControls.classList.add("is-hidden");
  doorsStage.classList.remove("is-fading", "is-gone");
  coverSection.classList.remove("doors-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => {
    if (!isDoorsOpen) {
      document.body.style.overflow = "hidden";
    }
  }, 550);
}

function syncFloatingControls() {
  if (!isDoorsOpen) {
    floatingControls.classList.add("is-hidden");
    return;
  }
  // Show floating audio & menu buttons once the user scrolls past the cover toward page 2
  const heroTop = heroSection.getBoundingClientRect().top;
  const pastCover = heroTop < window.innerHeight * 0.55;
  floatingControls.classList.toggle("is-hidden", !pastCover);
}

window.addEventListener("scroll", syncFloatingControls, { passive: true });

doorsStage.addEventListener("click", handleTapToOpen);
doorsStage.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    handleTapToOpen();
  }
});

tapOpenBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  handleTapToOpen();
});

scrollEnterBtn.addEventListener("click", () => {
  heroSection.scrollIntoView({ behavior: "smooth" });
});
skipBtn.addEventListener("click", skipToSecondPage);
replayBtn.addEventListener("click", replayInvitation);
navReplayBtn.addEventListener("click", replayInvitation);

scrollNextBtn.addEventListener("click", () => {
  document.getElementById("families").scrollIntoView({ behavior: "smooth" });
});

/* ==================== DRAWER MENU ==================== */
const menuBtn = document.getElementById("menu-btn");
const navCloseBtn = document.getElementById("nav-close-btn");
const navDrawer = document.getElementById("nav-drawer");
const navBackdrop = document.getElementById("nav-backdrop");

function openNavDrawer() {
  navDrawer.classList.add("is-open");
  navBackdrop.classList.add("is-open");
}

function closeNavDrawer() {
  navDrawer.classList.remove("is-open");
  navBackdrop.classList.remove("is-open");
}

menuBtn.addEventListener("click", openNavDrawer);
navCloseBtn.addEventListener("click", closeNavDrawer);
navBackdrop.addEventListener("click", closeNavDrawer);
document.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", closeNavDrawer);
});

/* ==================== AMBIENT TRADITIONAL MUSIC (WEB AUDIO) ==================== */
const audioBtn = document.getElementById("audio-btn");
const audioIconOn = document.getElementById("audio-icon-on");
const audioIconOff = document.getElementById("audio-icon-off");

let audioCtx = null;
let masterGain = null;
let melodyTimer = null;
let isMusicPlaying = false;

// Pentatonic Carnatic Mohanam / Bhupali notes in Hz (Sa, Ri2, Ga3, Pa, Da2, Sa')
const RAGA_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
const MELODY_PATTERN = [0, 1, 2, 4, 3, 2, 1, 0, 2, 3, 5, 4, 3, 2, 1, 0];
let stepIndex = 0;

function updateAudioIcons() {
  audioIconOn.classList.toggle("hidden", !isMusicPlaying);
  audioIconOff.classList.toggle("hidden", isMusicPlaying);
}

function playSoftNote(freq, duration = 1.6) {
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const noteGain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(0.075, now + 0.18);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(noteGain);
  noteGain.connect(masterGain);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

function startMusic() {
  if (isMusicPlaying) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.55;
      masterGain.connect(audioCtx.destination);

      // Gentle Tanpura-like Sa-Pa drone
      [130.81, 196.0].forEach((freq) => {
        const drone = audioCtx.createOscillator();
        const droneGain = audioCtx.createGain();
        drone.type = "triangle";
        drone.frequency.value = freq;
        droneGain.gain.value = 0.025;
        drone.connect(droneGain);
        droneGain.connect(masterGain);
        drone.start();
      });
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    isMusicPlaying = true;
    updateAudioIcons();

    clearInterval(melodyTimer);
    playSoftNote(RAGA_NOTES[MELODY_PATTERN[stepIndex % MELODY_PATTERN.length]]);
    stepIndex += 1;

    melodyTimer = setInterval(() => {
      if (!isMusicPlaying) return;
      const noteIdx = MELODY_PATTERN[stepIndex % MELODY_PATTERN.length];
      playSoftNote(RAGA_NOTES[noteIdx]);
      stepIndex += 1;
    }, 1050);
  } catch {
    isMusicPlaying = false;
    updateAudioIcons();
  }
}

function stopMusic() {
  isMusicPlaying = false;
  clearInterval(melodyTimer);
  if (audioCtx && audioCtx.state === "running") {
    audioCtx.suspend();
  }
  updateAudioIcons();
}

audioBtn.addEventListener("click", () => {
  if (isMusicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }
});

/* ==================== LIVE COUNTDOWN ==================== */
function updateCountdown() {
  const target = new Date(WEDDING_CONFIG.eventStartIso).getTime();
  const diff = Math.max(0, target - Date.now());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("cd-seconds").textContent = String(seconds).padStart(2, "0");
}

/* ==================== .ICS CALENDAR DOWNLOAD ==================== */
document.getElementById("ics-btn").addEventListener("click", () => {
  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shubh Vivah//Hindu Wedding Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@shubhvivah.invite`,
    `DTSTAMP:${toUtcCompact(new Date().toISOString())}`,
    `DTSTART:${toUtcCompact(WEDDING_CONFIG.eventStartIso)}`,
    `DTEND:${toUtcCompact(WEDDING_CONFIG.eventEndIso)}`,
    `SUMMARY:Wedding of ${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}`,
    `DESCRIPTION:${WEDDING_CONFIG.ceremonyTitle} (${WEDDING_CONFIG.ceremonyTime})`,
    `LOCATION:${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "wedding-invitation.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
});

/* ==================== BLESSINGS & WISHES ==================== */
const wishForm = document.getElementById("wish-form");
const wishNameInput = document.getElementById("wish-name");
const wishMsgInput = document.getElementById("wish-message");
const wishFeedback = document.getElementById("wish-feedback");
const wishesList = document.getElementById("wishes-list");

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return [...WEDDING_CONFIG.defaultWishes];
}

function saveWishes(wishes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Ignore storage write errors in restricted contexts
  }
}

function formatRelativeTime(timestamp) {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} min${mins > 1 ? "s" : ""} ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

function renderWishes() {
  const wishes = loadWishes();
  wishesList.innerHTML = "";

  wishes.forEach((wish) => {
    const card = document.createElement("article");
    card.className = "wish-card";

    const avatar = document.createElement("div");
    avatar.className = "wish-avatar";
    avatar.innerHTML = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

    const body = document.createElement("div");
    body.className = "wish-card-body";

    const head = document.createElement("div");
    head.className = "wish-card-head";

    const author = document.createElement("span");
    author.className = "wish-author";
    author.textContent = wish.name;

    const time = document.createElement("span");
    time.className = "wish-time";
    time.textContent = formatRelativeTime(wish.createdAt);

    const text = document.createElement("p");
    text.className = "wish-text";
    text.textContent = wish.message;

    head.appendChild(author);
    head.appendChild(time);
    body.appendChild(head);
    body.appendChild(text);
    card.appendChild(avatar);
    card.appendChild(body);
    wishesList.appendChild(card);
  });
}

wishForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = wishNameInput.value.trim();
  const message = wishMsgInput.value.trim();

  if (!name || !message) {
    wishFeedback.textContent = "Please enter both your name and wishes.";
    wishFeedback.classList.add("is-error");
    return;
  }

  const wishes = loadWishes();
  wishes.unshift({ name, message, createdAt: Date.now() });
  saveWishes(wishes);
  renderWishes();

  wishForm.reset();
  wishFeedback.classList.remove("is-error");
  wishFeedback.textContent = "Thank you! Your blessings have been added.";
  setTimeout(() => {
    wishFeedback.textContent = "";
  }, 3500);
});

/* ==================== INIT ==================== */
document.body.style.overflow = "hidden";
window.scrollTo({ top: 0, behavior: "instant" });
hydrateContent();
updateCountdown();
setInterval(updateCountdown, 1000);
renderWishes();
