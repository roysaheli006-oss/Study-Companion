/* ---------- TIMER STATE ---------- */
let timer = null;
let timeLeft = 0;
let phaseIndex = 0;
let phases = [];
let isRunning = false;

/* ---------- START SESSION ---------- */
function startSession(level) {
  const presets = {
    high: [30, 15, 30],
    medium: [40, 20, 40],
    low: [60, 30, 60]
  };

  phases = presets[level];
  phaseIndex = 0;

  document.getElementById("stress-select").classList.add("hidden");
  document.getElementById("timer-section").classList.remove("hidden");

  startPhase();
}

/* ---------- START PHASE ---------- */
function startPhase() {
  clearInterval(timer);

  const isBreak = phaseIndex === 1;
  const phaseEl = document.getElementById("phase");
  const timeEl = document.getElementById("time");

  phaseEl.textContent = isBreak ? "Break Time 🌿" : "Study Time 📘";
  phaseEl.className = isBreak ? "break" : "study";
  timeEl.className = isBreak ? "break" : "study";
  document.body.className = isBreak ? "break-mode" : "";

  timeLeft = phases[phaseIndex] * 60;
  updateDisplay();

  playChime();
  isRunning = true;

  timer = setInterval(countdown, 1000);
}

/* ---------- COUNTDOWN ---------- */
function countdown() {
  if (!isRunning) return;

  timeLeft--;
  updateDisplay();

  if (timeLeft <= 0) {
    clearInterval(timer);
    phaseIndex++;

    if (phaseIndex < phases.length) {
      startPhase();
    } else {
      endSession();
    }
  }
}

/* ---------- DISPLAY ---------- */
function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  document.getElementById("time").textContent =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

/* ---------- CONTROLS ---------- */
function pauseTimer() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timer);
  } else {
    isRunning = true;
    timer = setInterval(countdown, 1000);
  }
}

function resetTimer() {
  clearInterval(timer);
  timer = null;
  isRunning = false;
  phaseIndex = 0;
  timeLeft = 0;

  document.body.className = "";
  document.getElementById("time").textContent = "00:00";
  document.getElementById("phase").textContent = "Study Time 📘";

  document.getElementById("timer-section").classList.add("hidden");
  document.getElementById("stress-select").classList.remove("hidden");
}

/* ---------- SESSION END ---------- */
function endSession() {
  isRunning = false;
  playChime();
  document.getElementById("phase").textContent =
    "Session Complete 🌸 You showed up 🤍";
}

/* ---------- CHIME ---------- */
function playChime() {
  const chime = document.getElementById("chime");
  if (!chime) return;

  chime.currentTime = 0;
  chime.play().catch(() => {
    // autoplay block? ignore silently
  });
}
function logout() {
  if (!confirm("You can come back anytime 🌷\nLog out now?")) return;
  localStorage.removeItem("user");
  window.location.href = "index.html";
}
