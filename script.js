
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

                                    const title = document.createElement("h3");
                                            title.textContent = task.title;

                                                    const description = document.createElement("p");
                                                            description.textContent = task.description;

                                                                    const deadline = document.createElement("p");
                                                                            deadline.textContent = "Deadline: " + (task.deadline || "Not set");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });

        div.append(title, description, deadline, editButton);
        taskList.appendChild(div);
    });
}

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

    const newDeadline = prompt(
        "Enter new deadline:",
        task.deadline
    );

    if (newDeadline === null) return;

    if (newTitle.trim() === "") {
        alert("Task title cannot be empty.");
        return;
    }

    task.title = newTitle.trim();
    task.description = newDescription;
    task.deadline = newDeadline;

    saveTasks();
    displayTasks();

    alert("Task updated successfully!");
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

                                                                                                                                                    updateButton.addEventListener("click", function() {
                                                                                                                                                                const newDeadline = deadlineInput.value;

    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        deadline: deadline
    };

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

                                                                                                                                                                                                                                                                                                                                                                                                                                                                        // Display tasks when the page loads
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        displayTasks();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        