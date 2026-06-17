// =======================
// Smart To-Do List Script
// =======================

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTaskBtn");

const searchInput = document.getElementById("searchInput");
const taskList = document.getElementById("taskList");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const taskCounter = document.getElementById("taskCounter");
const emptyState = document.getElementById("emptyState");

const clearCompleted = document.getElementById("clearCompleted");
const deleteAll = document.getElementById("deleteAll");

const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ---------- Save ----------
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------- Render ----------
function renderTasks() {

    taskList.innerHTML = "";

    const keyword = searchInput.value.toLowerCase();

    let filtered = tasks.filter(task => {

        const matchSearch =
            task.text.toLowerCase().includes(keyword);

        const matchFilter =
            currentFilter === "all" ||
            (currentFilter === "active" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        return matchSearch && matchFilter;
    });

    if (filtered.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }
// Update Task Counter
if (filtered.length === 1) {
    taskCounter.textContent = "1 Task";
} else {
    taskCounter.textContent = filtered.length + " Tasks";
}
    filtered.forEach(task => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `

            <div class="task-left">

                <span class="task-title">
                    ${task.text}
                </span>

                <span class="task-date">
                    📅 ${task.date || "No Date"}
                </span>

                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>

            </div>

            <div class="task-actions">

                <button
    title="${task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}"
    onclick="toggleTask(${task.id})">
    ${task.completed ? '↩️' : '✔️'}
</button>

<button
    title="Edit Task"
    onclick="editTask(${task.id})">
    ✏️
</button>

<button
    title="Delete Task"
    onclick="deleteTask(${task.id})">
    🗑️
</button>
            </div>

        `;

        taskList.appendChild(li);

    });

    updateProgress();
    saveTasks();
}

// ---------- Add ----------
addTaskBtn.onclick = () => {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;
    }

    tasks.push({

        id: Date.now(),

        text: text,

        date: dueDate.value,

        priority: priority.value,

        completed: false

    });

    taskInput.value = "";
    dueDate.value = "";

    renderTasks();

};

// Enter Key Support
taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTaskBtn.click();

    }

});

// ---------- Toggle ----------
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });

    renderTasks();

}

// ---------- Delete ----------
function deleteTask(id) {

    if (!confirm("Delete this task?")) return;

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();

}

// ---------- Edit ----------
function editTask(id) {

    let task = tasks.find(t => t.id === id);

    let newText = prompt("Edit Task", task.text);

    if (newText && newText.trim() !== "") {

        task.text = newText.trim();

        renderTasks();

    }

}

// ---------- Progress ----------
function updateProgress() {

   // taskCounter.textContent =
        //tasks.length + " Tasks";//

    if (tasks.length === 0) {

        progressFill.style.width = "0%";

        progressText.textContent = "0%";

        return;

    }

    let completed =
        tasks.filter(task => task.completed).length;

    let percent =
        Math.round((completed / tasks.length) * 100);

    progressFill.style.width =
        percent + "%";

    progressText.textContent =
        percent + "%";

}

// ---------- Filters ----------
document.querySelectorAll(".filter-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn")
            .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});

// ---------- Search ----------
searchInput.addEventListener("input", renderTasks);

// ---------- Clear Completed ----------
clearCompleted.onclick = () => {

    tasks = tasks.filter(task => !task.completed);

    renderTasks();

};

// ---------- Delete All ----------
deleteAll.onclick = () => {

    // ALL
    if (currentFilter === "all") {

        if (tasks.length === 0) {
            alert("No tasks to be deleted!");
            return;
        }

        if (!confirm("Delete all tasks?")) return;

        tasks = [];
    }

    // ACTIVE
    else if (currentFilter === "active") {

        const activeTasks = tasks.filter(task => !task.completed);

        if (activeTasks.length === 0) {
            alert("No active tasks to be deleted!");
            return;
        }

        if (!confirm("Delete all active tasks?")) return;

        tasks = tasks.filter(task => task.completed);
    }

    // COMPLETED
    else if (currentFilter === "completed") {

        const completedTasks = tasks.filter(task => task.completed);

        if (completedTasks.length === 0) {
            alert("No completed tasks to be deleted!");
            return;
        }

        if (!confirm("Delete all completed tasks?")) return;

        tasks = tasks.filter(task => !task.completed);
    }

    renderTasks();
};

// ---------- Theme ----------
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";

}

themeToggle.onclick = () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeToggle.textContent = "☀️";

    } else {

        localStorage.setItem("theme", "light");

        themeToggle.textContent = "🌙";

    }

};

// ---------- Initial ----------
renderTasks();