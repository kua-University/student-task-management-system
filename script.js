
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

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

        // Input for setting or changing deadline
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

        div.append(
            title,
            description,
            deadline,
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

// Display tasks when page loads
displayTasks();
