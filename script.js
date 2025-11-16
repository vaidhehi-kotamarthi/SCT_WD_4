function addTask() {
  var taskInput = document.getElementById("taskInput");
  var dateInput = document.getElementById("dateInput");
  var timeInput = document.getElementById("timeInput");

  var taskText = taskInput.value;
  var taskDate = dateInput.value;
  var taskTime = timeInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  var li = document.createElement("li");

  var taskInfo = document.createElement("div");
  taskInfo.className = "task-text";
  taskInfo.innerHTML = taskText;

  if (taskDate !== "" || taskTime !== "") {
    taskInfo.innerHTML += "<br><small>" + taskDate + " " + taskTime + "</small>";
  }

  var btnGroup = document.createElement("div");
  btnGroup.className = "task-buttons";

  // Complete button
  var completeBtn = document.createElement("button");
  completeBtn.className = "complete-btn";
  completeBtn.appendChild(document.createTextNode("✔"));
  completeBtn.onclick = function() {
    if (li.className === "completed") {
      li.className = "";
    } else {
      li.className = "completed";
    }
  };
  btnGroup.appendChild(completeBtn);

  // Edit button
  var editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.appendChild(document.createTextNode("✎"));
  editBtn.onclick = function() {
    var currentText = taskText;
    var newText = prompt("Edit task", currentText);
    if (newText !== null && newText !== "") {
      taskText = newText;
      taskInfo.innerHTML = newText;
      if (taskDate !== "" || taskTime !== "") {
        taskInfo.innerHTML += "<br><small>" + taskDate + " " + taskTime + "</small>";
      }
    }
  };
  btnGroup.appendChild(editBtn);

  // Delete button
  var deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.appendChild(document.createTextNode("✖"));
  deleteBtn.onclick = function() {
    li.parentNode.removeChild(li);
  };
  btnGroup.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(btnGroup);

  document.getElementById("taskList").appendChild(li);

  // Clear inputs
  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
}