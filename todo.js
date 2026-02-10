function addTask() {
  const taskInput = document.getElementById("task-input");
  const dateInput = document.getElementById("date-input");
  const taskList = document.getElementById("task-list");

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) return;

  const card = document.createElement("div");
  card.className = "task-card";

  card.innerHTML = `
    <input type="checkbox" class="task-check">
    <div class="task-info">
      <h4>${task}</h4>
      <p>📅 ${date}</p>
      <span class="reminder">⏰ Reminder set</span>
    </div>
  `;

  const checkbox = card.querySelector(".task-check");
  checkbox.addEventListener("change", () => {
    card.classList.toggle("completed");
  });

  taskList.appendChild(card);

  taskInput.value = "";
  dateInput.value = "";
}
