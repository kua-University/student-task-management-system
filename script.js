
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Support tasks saved before the completion feature was added
tasks.forEach((task) => {
    if (task.completed === undefined) {
        task.completed = false;
    }
});

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display all tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const div = document.createElement("div");
        div.className = "task";

        // Task title
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Task description
        const description = document.createElement("p");
        description.textContent = task.description;

        // Task deadline
        const deadline = document.createElement("p");
        deadline.textContent =
            "Deadline: " + (task.deadline || "Not set");

        // Show completion status
        const status = document.createElement("p");
        status.textContent = task.completed
            ? "Status: Completed"
            : "Status: Pending";

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });

        // Update deadline input
        const deadlineInput = document.createElement("input");
        deadlineInput.type = "date";
        deadlineInput.value = task.deadline || "";

        // Update deadline button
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

        // Mark as completed button
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed
            ? "Completed"
            : "Mark as Completed";

        completeButton.type = "button";
        completeButton.disabled = task.completed;

        completeButton.addEventListener("click", function() {
            task.completed = true;

            saveTasks();
            displayTasks();

            alert("Task marked as completed!");
        });

        // Add all elements to the task
        div.append(
            title,
            description,
            deadline,
            status,
            editButton,
            deadlineInput,
            updateButton,
            completeButton
        );

        taskList.appendChild(div);
    });
}

// Edit existing task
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
        deadline: deadline,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskForm.reset();
});

// Display saved tasks when the page loads
displayTasks();
