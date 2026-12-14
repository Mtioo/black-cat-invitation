/* =====================================================
   BLACK CAT INVITATION — EDITABLE BEHAVIOR FILE
   Password, NO-button movement, YES celebration, music.
   ===================================================== */

// CHANGE THE PASSWORD HERE:
const INVITE_PASSWORD = "19";

const gate = document.getElementById("gate");
const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const passwordError = document.getElementById("password-error");
const invitation = document.getElementById("invitation");
const arena = document.getElementById("actions");
const noButton = document.getElementById("no-button");
const yesButton = document.getElementById("yes-button");
const heartsLayer = document.getElementById("hearts-layer");
const song = document.getElementById("date-song");
const playerToggle = document.getElementById("player-toggle");
const playerDisc = document.getElementById("player-disc");
const playerStatus = document.getElementById("track-status");
const songProgress = document.getElementById("song-progress");
const cursorSparkles = document.getElementById("cursor-sparkles");

// EDIT YOUR DATE HERE. Format: "2027-01-14T19:00:00" (local time).
// Leave as an empty string until you decide the date.
const DATE_COUNTDOWN = "2026-12-15T19:00:00";

// EDIT THE MEMORY CARD HERE.
const MEMORY_CAPTION = "One day, this will be our favorite story.";
const MEMORY_DATE = "TO BE CONTINUED ♡";

// Accept English, Persian, and Arabic numerals.
function normalizeDigits(value) {
  return value
    .replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .trim();
}

function unlockInvitation(event) {
  event.preventDefault();
  if (normalizeDigits(passwordInput.value) === INVITE_PASSWORD) {
    playFx("unlock");
    gate.classList.add("is-hidden");
    invitation.setAttribute("aria-hidden", "false");
    showSystemToast("SYSTEM // PRIVATE MESSAGE", "THE BLACK CAT IS ONLINE ✦");
    passwordError.textContent = "";
    setTimeout(() => passwordInput.blur(), 100);
  } else {
    passwordError.textContent = "Not quite. Try again. ♡";
    passwordInput.value = "";
    passwordInput.focus();
  }
}
passwordForm.addEventListener("submit", unlockInvitation);

// Keep NO inside its arena and away from YES.
function moveNoButton() {
  if (!arena || !noButton || document.body.classList.contains("celebrate")) return;
  const arenaRect = arena.getBoundingClientRect();
  const yesRect = yesButton.getBoundingClientRect();
  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;
  const pad = 10;
  const minX = pad;
  const maxX = Math.max(minX, arenaRect.width - buttonWidth - pad);
  const minY = 42;
  const maxY = Math.max(minY, arenaRect.height - buttonHeight - pad);
  let x = minX;
  let y = minY;
  let safe = false;
  for (let attempt = 0; attempt < 35; attempt++) {
    x = minX + Math.random() * (maxX - minX);
    y = minY + Math.random() * (maxY - minY);
    const candidate = { left: arenaRect.left + x, right: arenaRect.left + x + buttonWidth, top: arenaRect.top + y, bottom: arenaRect.top + y + buttonHeight };
    const overlapsYes = !(candidate.right < yesRect.left - 12 || candidate.left > yesRect.right + 12 || candidate.bottom < yesRect.top - 12 || candidate.top > yesRect.bottom + 12);
    if (!overlapsYes) { safe = true; break; }
  }
  if (!safe) { x = minX; y = maxY; }
  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;
  noButton.style.transform = "none";
}
noButton.addEventListener("pointerenter", moveNoButton);
noButton.addEventListener("pointerdown", event => { event.preventDefault(); moveNoButton(); });
noButton.addEventListener("click", event => { event.preventDefault(); moveNoButton(); });
noButton.addEventListener("touchstart", event => { event.preventDefault(); moveNoButton(); }, { passive: false });
window.addEventListener("resize", () => {
  if (!document.body.classList.contains("celebrate")) {
    noButton.style.left = "50%";
    noButton.style.top = "99px";
    noButton.style.transform = "translateX(-50%)";
  }
});

function makeHearts() {
  const symbols = ["♡", "♥", "ღ", "✧"];
  for (let i = 0; i < 34; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 25}px`;
    heart.style.setProperty("--duration", `${3.8 + Math.random() * 3.8}s`);
    heart.style.setProperty("--drift", `${-65 + Math.random() * 130}px`);
    heart.style.animationDelay = `${Math.random() * 1.8}s`;
    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 8500);
  }
}

function acceptDate() {
  if (document.body.classList.contains("celebrate")) return;
  document.body.classList.add("celebrate");
  yesButton.textContent = "IT'S A DATE ✦";
  document.getElementById("kicker").textContent = "WELL, LOOK AT THAT";
  document.getElementById("micro-label").textContent = "OFFICIALLY A DATE";
  document.getElementById("main-title").textContent = "YOU SAID YES.";
  document.getElementById("question").textContent = "I had a feeling you'd say yes. ♡";
  document.getElementById("subline").textContent = "Okay, now you've made me smile.";
  document.getElementById("footer-copy").textContent = "A DATE IS A DATE · 019";
  document.getElementById("response-intro").textContent = "ILY. You just made my day. ♡";
  playFx("celebrate");
  showSystemToast("NEW STATUS // CONFIRMED", "ITS OFFICIALLY A DATE ♡");
  const artStage = document.getElementById("art-stage");
  artStage.classList.add("is-transforming");
  setTimeout(() => artStage.classList.add("is-sun"), 180);
  const response = document.getElementById("response");
  response.classList.add("is-revealing");
  makeHearts();
  startCountdown();
  document.getElementById("memory-caption").textContent = MEMORY_CAPTION;
  document.getElementById("memory-date").textContent = MEMORY_DATE;
  const heartInterval = setInterval(makeHearts, 1400);
  setTimeout(() => clearInterval(heartInterval), 16000);

  // Music starts only after YES, because browsers block autoplay before interaction.
  // Add your audio file at: assets/tie-that-binds.mp3
  song.volume = 0.65;
  song.play().then(updatePlayerState).catch(() => {
    // The player remains available; add the audio file to enable playback.
    playerStatus.textContent = "ADD YOUR MP3 IN /assets";
    playerToggle.textContent = "▶";
  });
}
yesButton.addEventListener("click", acceptDate);
document.querySelector(".tally-open-button")?.addEventListener("click", () => playFx("tap"));


/* MUSIC PLAYER CONTROLS */
function updatePlayerState() {
  const playing = !song.paused;
  playerToggle.textContent = playing ? "Ⅱ" : "▶";
  playerDisc.classList.toggle("is-playing", playing);
  playerStatus.textContent = playing ? "NOW PLAYING" : "PAUSED";
}
playerToggle.addEventListener("click", () => {
  playFx("tap");
  if (song.paused) {
    song.play().then(updatePlayerState).catch(() => {
      playerStatus.textContent = "ADD MP3 TO /assets";
    });
  } else {
    song.pause();
    updatePlayerState();
  }
});
song.addEventListener("play", updatePlayerState);
song.addEventListener("pause", updatePlayerState);
song.addEventListener("timeupdate", () => {
  if (Number.isFinite(song.duration) && song.duration > 0) {
    songProgress.value = String((song.currentTime / song.duration) * 100);
  }
});
song.addEventListener("loadedmetadata", () => { playerStatus.textContent = "READY WHEN YOU ARE"; });
song.addEventListener("error", () => { playerStatus.textContent = "ADD MP3 TO /assets"; });
songProgress.addEventListener("input", () => {
  if (Number.isFinite(song.duration) && song.duration > 0) {
    song.currentTime = (Number(songProgress.value) / 100) * song.duration;
  }
});


/* TINY SYNTH SOUND EFFECTS — generated in-browser; no extra audio file needed. */
let fxContext = null;
function playFx(kind = "tap") {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!fxContext) fxContext = new AudioContextClass();
    if (fxContext.state === "suspended") fxContext.resume();
    const now = fxContext.currentTime;
    const notes = kind === "celebrate"
      ? [{ f: 659.25, t: 0, d: .17 }, { f: 783.99, t: .13, d: .2 }, { f: 987.77, t: .28, d: .34 }]
      : kind === "unlock"
        ? [{ f: 523.25, t: 0, d: .1 }, { f: 783.99, t: .09, d: .16 }]
        : [{ f: 740, t: 0, d: .07 }];
    notes.forEach(note => {
      const osc = fxContext.createOscillator();
      const gain = fxContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.f, now + note.t);
      gain.gain.setValueAtTime(.0001, now + note.t);
      gain.gain.exponentialRampToValueAtTime(kind === "celebrate" ? .075 : .035, now + note.t + .018);
      gain.gain.exponentialRampToValueAtTime(.0001, now + note.t + note.d);
      osc.connect(gain);
      gain.connect(fxContext.destination);
      osc.start(now + note.t);
      osc.stop(now + note.t + note.d + .02);
    });
  } catch (_) {
    // Sound is decorative; the invitation remains fully usable if audio is unavailable.
  }
}


/* A tiny synthesized cat meow. Triggered only by a real tap/click on the cat. */
function playCatMeow() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!fxContext) fxContext = new AudioContextClass();
    if (fxContext.state === "suspended") fxContext.resume();

    const ctx = fxContext;
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    harmonic.type = "sine";
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, start);
    filter.Q.value = 0.7;

    // A short upward-then-downward pitch glide gives a recognizable playful "meow".
    osc.frequency.setValueAtTime(520, start);
    osc.frequency.exponentialRampToValueAtTime(820, start + 0.11);
    osc.frequency.exponentialRampToValueAtTime(390, start + 0.42);
    harmonic.frequency.setValueAtTime(1040, start);
    harmonic.frequency.exponentialRampToValueAtTime(1640, start + 0.11);
    harmonic.frequency.exponentialRampToValueAtTime(780, start + 0.42);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.035);
    gain.gain.setValueAtTime(0.12, start + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
    harmonicGain.gain.setValueAtTime(0.0001, start);
    harmonicGain.gain.exponentialRampToValueAtTime(0.035, start + 0.04);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    gain.connect(filter);
    harmonicGain.connect(filter);
    filter.connect(ctx.destination);
    osc.start(start);
    harmonic.start(start);
    osc.stop(start + 0.5);
    harmonic.stop(start + 0.43);
  } catch (_) {
    // Sound is optional; tapping the cat still triggers its visual reaction.
  }
}

/* COUNTDOWN — stays in a friendly placeholder state until a date is set. */
let countdownTimer = null;
function startCountdown() {
  const hint = document.getElementById("countdown-hint");
  if (!DATE_COUNTDOWN) {
    hint.textContent = "Set DATE_COUNTDOWN in script.js when the date is decided ♡";
    return;
  }
  const target = new Date(DATE_COUNTDOWN).getTime();
  if (!Number.isFinite(target)) {
    hint.textContent = "Check the date format in script.js.";
    return;
  }
  function tick() {
    const distance = target - Date.now();
    if (distance <= 0) {
      ["count-days", "count-hours", "count-minutes", "count-seconds"].forEach(id => document.getElementById(id).textContent = "00");
      hint.textContent = "";
      document.getElementById("countdown-card").classList.add("is-arrived");
      clearInterval(countdownTimer);
      return;
    }
    const values = [Math.floor(distance / 86400000), Math.floor(distance / 3600000) % 24, Math.floor(distance / 60000) % 60, Math.floor(distance / 1000) % 60];
    ["count-days", "count-hours", "count-minutes", "count-seconds"].forEach((id, index) => {
      document.getElementById(id).textContent = String(values[index]).padStart(2, "0");
    });
  }
  tick();
  countdownTimer = setInterval(tick, 1000);
}

/* MEMORY PHOTO — add assets/our-memory.jpg to reveal the image. */
const memoryPhoto = document.getElementById("memory-photo");
const photoPlaceholder = document.getElementById("photo-placeholder");
memoryPhoto.addEventListener("load", () => {
  memoryPhoto.style.display = "block";
  photoPlaceholder.style.display = "none";
});
memoryPhoto.addEventListener("error", () => {
  memoryPhoto.style.display = "none";
  photoPlaceholder.style.display = "block";
});

// A cached/local image can finish loading before the listeners are attached.
// Check its current state immediately so it is shown in that case too.
function syncMemoryPhoto() {
  if (memoryPhoto.complete && memoryPhoto.naturalWidth > 0) {
    memoryPhoto.style.display = "block";
    photoPlaceholder.style.display = "none";
  } else if (memoryPhoto.complete && memoryPhoto.naturalWidth === 0) {
    memoryPhoto.style.display = "none";
    photoPlaceholder.style.display = "block";
  }
}
syncMemoryPhoto();

/* SMALL SPARKLE TRAIL FOR MOUSE AND TOUCH */
let lastSparkAt = 0;
function addPointerSpark(x, y) {
  const now = Date.now();
  if (now - lastSparkAt < 65) return;
  lastSparkAt = now;
  const spark = document.createElement("span");
  spark.className = "pointer-spark";
  spark.textContent = Math.random() > .5 ? "✦" : "✧";
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  cursorSparkles.appendChild(spark);
  setTimeout(() => spark.remove(), 800);
}
window.addEventListener("pointermove", event => {
  if (event.pointerType === "mouse") addPointerSpark(event.clientX, event.clientY);
}, { passive: true });
window.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse") addPointerSpark(event.clientX, event.clientY);
}, { passive: true });


/* SYSTEM TOASTS — short, non-blocking status messages. */
let toastTimer = null;
function showSystemToast(title, message) {
  const toast = document.getElementById("system-toast");
  if (!toast) return;
  document.getElementById("toast-title").textContent = title;
  document.getElementById("toast-copy").textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

/* INTERACTIVE BLACK CAT — tap/click or press Enter/Space to pet. */
const catArt = document.getElementById("cat-art");
const artStageForCat = document.getElementById("art-stage");
let catPetCount = 0;
function petBlackCat() {
  if (!catArt || document.body.classList.contains("celebrate")) return;
  catPetCount += 1;
  catArt.classList.remove("is-petted");
  artStageForCat.classList.remove("cat-loved");
  void catArt.getBoundingClientRect();
  catArt.classList.add("is-petted");
  artStageForCat.classList.add("cat-loved");
  catArt.setAttribute("aria-pressed", "true");
  const reaction = document.getElementById("cat-reaction");
  if (reaction) reaction.textContent = catPetCount % 3 === 0 ? "MORE PETS ♡" : (catPetCount % 2 ? "♡ purr ♡" : "meow! ✧");
  playCatMeow();
  setTimeout(() => {
    artStageForCat.classList.remove("cat-loved");
    catArt.classList.remove("is-petted");
    catArt.setAttribute("aria-pressed", "false");
  }, 1400);
}
if (catArt) {
  catArt.addEventListener("click", petBlackCat);
  catArt.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      petBlackCat();
    }
  });
}
