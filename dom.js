//dom=doc. obj. model
// used to create new ele
//to update style
//to change content
//to delete ele
// to access selector froem html doc
//document.getElementById('id selector')
//document.getElementsByClassName('class selector')
//document.querySelector()

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <span class="remove" onclick="this.parentElement.remove()">remove</span>
    `;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}