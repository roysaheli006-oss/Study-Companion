let subjects = [];
let activeSubjectIndex = null;
const progressTimers = {};

/* ---------- LOAD ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("syllabusData");
  if (saved) subjects = JSON.parse(saved);
  renderSubjects(false);
});

/* ---------- SAVE ---------- */
function saveSubjects() {
  localStorage.setItem("syllabusData", JSON.stringify(subjects));
}

/* ---------- ADD SUBJECT ---------- */
function addSubject() {
  const input = document.getElementById("subject-input");
  const name = input.value.trim();
  if (!name) return;

  subjects.push({
    name,
    topics: [],
    lastProgress: 0
  });

  input.value = "";
  saveSubjects();
  renderSubjects(false);
}

/* ---------- RENDER ---------- */
function renderSubjects(animate = false) {
  const container = document.getElementById("subject-cards");
  container.innerHTML = "";

  subjects.forEach((subject, index) => {
    const percent = getProgressPercent(subject);

    const card = document.createElement("div");
    card.className = "feature-card";
    card.onclick = () => toggleSubject(index);

    card.innerHTML = `
      <h3>📘 ${subject.name}</h3>
      <p class="progress-text" id="progress-${index}">
        ${subject.topics.length === 0
          ? "No syllabus added yet 🌱"
          : `Progress: ${subject.lastProgress}%`}
      </p>
    `;

    /* ---------- DETAILS ---------- */
    if (activeSubjectIndex === index) {
      const detail = document.createElement("div");
      detail.className = "syllabus-detail";

      detail.innerHTML = `
        <div class="add-task">
          <input
            type="text"
            placeholder="Add syllabus topic"
            id="topic-input-${index}"
            onclick="event.stopPropagation()"
          >
          <button class="btn add" onclick="addTopic(event, ${index})">
            ＋ Add
          </button>
        </div>

        <ul class="topic-list">
          ${subject.topics.map((t, i) => `
            <li onclick="event.stopPropagation()">
              <label>
                <input
                  type="checkbox"
                  ${t.done ? "checked" : ""}
                  onclick="event.stopPropagation()"
                  onchange="toggleTopic(event, ${index}, ${i})"
                >
                ${t.name}
              </label>
            </li>
          `).join("")}
        </ul>
      `;
      card.appendChild(detail);
    }

    container.appendChild(card);

    /* ---------- PROGRESS UPDATE ---------- */
    const el = document.getElementById(`progress-${index}`);

    if (subject.topics.length === 0) return;

    // stop old animation if exists
    if (progressTimers[index]) {
      clearInterval(progressTimers[index]);
      delete progressTimers[index];
    }

    if (animate && percent > subject.lastProgress) {
      animateProgress(el, subject.lastProgress, percent, index);
    } else {
      el.textContent = `Progress: ${percent}%`;
    }

    subject.lastProgress = percent;
  });

  saveSubjects();
}

/* ---------- TOGGLE SUBJECT ---------- */
function toggleSubject(index) {
  activeSubjectIndex =
    activeSubjectIndex === index ? null : index;
  renderSubjects(false);
}

/* ---------- ADD TOPIC ---------- */
function addTopic(e, subjectIndex) {
  e.stopPropagation();

  const input = document.getElementById(`topic-input-${subjectIndex}`);
  const value = input.value.trim();
  if (!value) return;

  subjects[subjectIndex].topics.push({
    name: value,
    done: false
  });

  input.value = "";
  saveSubjects();
  renderSubjects(false);
}

/* ---------- TOGGLE TOPIC ---------- */
function toggleTopic(e, subjectIndex, topicIndex) {
  e.stopPropagation();

  const subject = subjects[subjectIndex];
  subject.topics[topicIndex].done =
    !subject.topics[topicIndex].done;

  const percent = getProgressPercent(subject);

  if (percent === 100) {
    showCelebration(subject.name);
  } else if (percent > subject.lastProgress) {
    showEncouragement();
  }

  saveSubjects();
  renderSubjects(true);
}

/* ---------- PROGRESS ---------- */
function getProgressPercent(subject) {
  if (subject.topics.length === 0) return 0;
  const done = subject.topics.filter(t => t.done).length;
  return Math.round((done / subject.topics.length) * 100);
}

function animateProgress(el, from, to, index) {
  let current = from;
  el.textContent = `Progress: ${current}%`;

  progressTimers[index] = setInterval(() => {
    current++;
    el.textContent = `Progress: ${current}%`;

    if (current >= to) {
      clearInterval(progressTimers[index]);
      delete progressTimers[index];
    }
  }, 14);
}

/* ---------- EMOTIONAL FEEDBACK ---------- */
const encouragements = [
  "Look at you go 🌷",
  "That counts 💛",
  "Small wins matter ✨",
  "You’re showing up 🤍",
  "Proud of you 🫶"
];

function showEncouragement() {
  showToast(encouragements[Math.floor(Math.random() * encouragements.length)]);
}

function showCelebration(subject) {
  showToast(`🎉 ${subject} completed! Take a breath 🤍`, true);
}

function showToast(text, big = false) {
  const toast = document.createElement("div");
  toast.className = "encourage-msg";
  if (big) toast.classList.add("celebrate");
  toast.textContent = text;

  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 50);
  setTimeout(() => toast.remove(), 2500);
}

function clearAllData() {
  if (!confirm("This will erase all subjects and progress. Are you sure?")) return;

  subjects = [];
  activeSubjectIndex = null;
  localStorage.removeItem("syllabusData");
  renderSubjects(false);
}
