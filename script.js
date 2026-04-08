let add = document.querySelector("#add");
let mainList = document.querySelector(".task-list");
let completedList = document.querySelector(".completed-list");

add.addEventListener('click', () => {
    let input = document.querySelector("#text");
    let dateInput = document.querySelector("#date");
    
    let text = input.value;
    let dateTime = dateInput.value;

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    // Container for the task
    let div = document.createElement("div");
    div.classList.add("tasks");

    // Task text and Date display
    let content = document.createElement("div");
    content.innerHTML = `<strong>${text}</strong> <br> <small>${dateTime}</small>`;
    
    // Edit Button
    let editBtn = document.createElement("button");
    editBtn.textContent = "edit";
    editBtn.classList.add("edit-btn");

    // Complete Button
    let doneBtn = document.createElement("button");
    doneBtn.textContent = "done";
    doneBtn.classList.add("done-btn");

    // Delete Button
    let delBtn = document.createElement("button");
    delBtn.textContent = "delete";
    delBtn.classList.add("delete");

    // --- Button Functionalities ---

    // Delete
    delBtn.addEventListener("click", () => {
        div.remove();
    });

    // Edit
    editBtn.addEventListener("click", () => {
        let newText = prompt("Edit your task:", text);
        if (newText !== null && newText !== "") {
            text = newText;
            content.innerHTML = `<strong>${text}</strong> <br> <small>${dateTime}</small>`;
        }
    });

    // Complete (Move to completed list)
    doneBtn.addEventListener("click", () => {
        div.classList.toggle("finished");
        if (div.classList.contains("finished")) {
            completedList.appendChild(div);
            doneBtn.textContent = "undo";
        } else {
            mainList.appendChild(div);
            doneBtn.textContent = "done";
        }
    });

    // Append everything
    div.appendChild(content);
    div.appendChild(editBtn);
    div.appendChild(doneBtn);
    div.appendChild(delBtn);

    mainList.appendChild(div);

    // Reset inputs
    input.value = "";
    dateInput.value = "";
});
