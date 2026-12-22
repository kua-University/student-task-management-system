
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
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
        deadline.textContent = "Deadline: " + (task.deadline || "Not set");

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });

        // Update deadline button
        const deadlineInput = document.createElement("input");
        deadlineInput.type = "date";
        deadlineInput.value = task.deadline || "";

        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Deadline";
        updateButton.type = "button";

        updateButton.addEventListener("click", function() {
            if (!deadlineInput.value) {
                alert("Please select a deadline.");
                return;
            }

            task.deadline = deadlineInput.value;
            saveTasks();
            displayTasks();

            alert("Deadline updated successfully!");
        });

        div.append(
            title,
            description,
            deadline,
            editButton,
            deadlineInput,
            updateButton
        );

        taskList.appendChild(div);
    });
}

// Edit task
function editTask(id) {
    const task = tasks.find((task) => task.id === id);

    if (!task) return;

    const newTitle = prompt("Enter new task title:", task.title);
    if (newTitle === null) return;

    const newDescription = prompt(
        "Enter new description:",
        task.description
    );
    if (newDescription === null) return;

    if (newTitle.trim() === "") {
        alert("Task title cannot be empty.");
        return;
    }

    task.title = newTitle.trim();
    task.description = newDescription;

    saveTasks();
    displayTasks();

    alert("Task updated successfully!");
}

// Add new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value;
    const deadline = document.getElementById("taskDeadline").value;

    if (!title) {
        alert("Please enter a task title.");
        return;
    }

    if (!deadline) {
        alert("Please select a deadline.");
        return;
    }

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

// Show saved tasks when page opens
displayTasks();
