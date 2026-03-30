// Select elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add task function
function addTask() {
  const taskValue = taskInput.value.trim();

  // Prevent empty task
  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "list-group-item";

  // Left side (checkbox + text)
  const leftDiv = document.createElement("div");
  leftDiv.className = "d-flex align-items-center flex-grow-1";

  // Toggle checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input";

  // Task text
  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = taskValue;

  // Toggle completed
  checkbox.addEventListener("change", function () {
    span.classList.toggle("completed");
  });

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // Right side buttons
  const actionDiv = document.createElement("div");
  actionDiv.className = "task-actions";

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn btn-warning btn-sm";

  editBtn.addEventListener("click", function () {
    const newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask.trim();
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm";

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  actionDiv.appendChild(editBtn);
  actionDiv.appendChild(deleteBtn);

  // Append to li
  li.appendChild(leftDiv);
  li.appendChild(actionDiv);

  // Append li to ul
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
}

// Button click event
addTaskBtn.addEventListener("click", addTask);

// Enter key support
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});