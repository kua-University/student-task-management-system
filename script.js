
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const div = document.createElement("div");
        div.className = "task";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + task.deadline;

        div.append(title, description, deadline);
        taskList.appendChild(div);
    });
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value;
    const deadline = document.getElementById("taskDeadline").value;

    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        deadline: deadline
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();
});

displayTasks();
