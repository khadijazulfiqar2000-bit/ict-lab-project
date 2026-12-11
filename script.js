"file for all the javascript" 
var tasks= []
function addTask() {
  var input = document.getElementById("taskInput");
  var text = input.value.trim();

  if (text === "") {
    return;
  }
  tasks.push(text);
  input.value = "";
  showTasks();
}

function showTasks() {
  var html = "";
  for (var i = 0; i < tasks.length; i++) {
    html += "<li>" + tasks[i] + "</li>";
  }
  document.getElementById("taskList").innerHTML = html;
}
