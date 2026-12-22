
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Save tasks to local storage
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
        deadline.textContent = "Deadline: " + (task.deadline || "Not set");

        // Edit task button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.type = "button";

        editButton.addEventListener("click", function() {
            const newTitle = prompt("Enter new task title:", task.title);

            if (newTitle === null) {
                return;
            }

            if (newTitle.trim() === "") {
                alert("Task title cannot be empty.");
                return;
            }

            const newDescription = prompt(
                "Enter new task description:",
                task.description
            );

            if (newDescription === null) {
                return;
            }

            task.title = newTitle.trim();
            task.description = newDescription;

            saveTasks();
            displayTasks();

            alert("Task updated successfully!");
        });

        // Deadline input
        const deadlineInput = document.createElement("input");
        deadlineInput.type = "date";
        deadlineInput.value = task.deadline || "";

        // Update deadline button
        const updateButton = document.createElement("button");
        updateButton.textContent = "Update Deadline";
        updateButton.type = "button";

        updateButton.addEventListener("click", function() {
            const newDeadline = deadlineInput.value;

            if (!newDeadline) {
                alert("Please select a deadline.");
                return;
            }

            task.deadline = newDeadline;

            saveTasks();
            displayTasks();

            alert("Task deadline updated successfully!");
        });

        // Add elements to task container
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

// Add new tasks
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value;
    const deadline = document.getElementById("taskDeadline").value;

    if (!title) {
        alert("Please enter a task title.");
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

// Display tasks when the page loads
displayTasks();
