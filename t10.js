const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";
    div.textContent = task;
    taskList.appendChild(div);
  });
}

// Add task event
addTaskBtn.addEventListener("click", () => {
  if (taskInput.value === "") return;

  tasks.push(taskInput.value);
  taskInput.value = "";
  saveTasks();
  displayTasks();
});

// Fetch external data (example: sample task)
async function fetchSampleTask() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!response.ok) throw new Error("API Error");

    const data = await response.json();
    tasks.push("Sample Task: " + data.title);
    saveTasks();
    displayTasks();

  } catch (error) {
    errorMsg.textContent = "Failed to load external task.";
  }
}

// Load data on page load
displayTasks();
fetchSampleTask();
