function addTask() {

    let input = document.getElementById("taskInput");

    if (input.value == "") {
        return;
    }

    let li = document.createElement("li");

    li.innerText = input.value;

    let deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";

    deleteButton.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}