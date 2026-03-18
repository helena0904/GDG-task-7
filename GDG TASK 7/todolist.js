var addBtn = document.getElementById("addBtn")
var taskInput = document.getElementById("taskInput")
var taskList = document.getElementById("taskList")

addBtn.onclick = function() {
    var task = taskInput.value
    if (task !== "") {
        var li = document.createElement("li")
        li.innerText = task
        taskList.appendChild(li)
        taskInput.value = ""
    }
}