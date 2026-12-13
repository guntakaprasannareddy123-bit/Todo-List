
function addTask() {

    let input = document.getElementById("taskInput");

    let taskList = document.getElementById("taskList");

    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create task text
    let span = document.createElement("span");

    span.textContent = task;

    // Complete task
    span.addEventListener("click", function() {

        span.classList.toggle("completed");

    });

    // Delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function() {

        li.remove();

    });

    // Add elements to li
    li.appendChild(span);

    li.appendChild(deleteBtn);

    // Add li to ul
    taskList.appendChild(li);

    // Clear input
    input.value = "";

}
