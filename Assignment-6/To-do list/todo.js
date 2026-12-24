const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const errorMsg = document.getElementById("errorMsg");

// Initial sample tasks matching the screenshot
let tasks = [
    { id: 1, text: "Learn HTML", completed: true },
    { id: 2, text: "Practice CSS", completed: true },
    { id: 3, text: "Build JavaScript Projects", completed: false },
    { id: 4, text: "Revise DOM Manipulation", completed: false }
];

function updateCounters() {
    totalCount.textContent = tasks.length;
    completedCount.textContent = tasks.filter(task => task.completed).length;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = `task-item d-flex align-items-center justify-content-between gap-3 ${task.completed ? "completed" : ""}`;

        // Left side: checkbox + task text
        const leftDiv = document.createElement("div");
        leftDiv.className = "d-flex align-items-center gap-3 flex-grow-1";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        // Right side: delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-btn";
        deleteBtn.setAttribute("aria-label", "Delete task");
        deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    updateCounters();
}

function addTask(event) {
    event.preventDefault();
    const text = taskInput.value.trim();

    // Prevent adding empty tasks
    if (text === "") {
        errorMsg.classList.remove("d-none");
        taskInput.focus();
        return;
    }

    errorMsg.classList.add("d-none");
    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Hide error message as soon as user starts typing
taskInput.addEventListener("input", () => {
    if (taskInput.value.trim() !== "") {
        errorMsg.classList.add("d-none");
    }
});

taskForm.addEventListener("submit", addTask);

// Initial render
renderTasks();