"file for all the javascript" 
var tasks= []
function addTask() {
  var input = document.getElementById("taskInput");
  var text = input.value.trim();

  if (text === "") {
    return;
  }
  tasks.push({  text: text, done: false } );
  input.value = "";
  showTasks();
}
  function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  showTasks();
}
 function deleteTask(index) {
  tasks.splice(index, 1);
  showTasks();
}
 function showTasks() {
  var html = "";
  var doneCount = 0;
  for (var i = 0; i < tasks.length; i++) {
    var cls = "";
  var label = "Done";
    if (tasks[i].done) {
       cls = "done";
     label = "Undo";
      doneCount++;
    }

   html += '<li class="' + cls + '"><span>' + tasks[i].text +'</span><div>' +
        '<button onclick="toggleTask(' + i + ')">' + label + '</button> ' +
           '<button onclick="deleteTask(' + i + ')">Delete</button></div></li>';
  }
document.getElementById("taskList").innerHTML = html;
  var pending = tasks.length - doneCount;
document.getElementById("taskCounter").innerHTML =
  "Total: " + tasks.length + " | Pending: " + pending + " | Done: " + doneCount;
}

var secondsLeft = 25 * 60;
var timerId = null;

function showTime() {
  var m = Math.floor(secondsLeft / 60);
  var s = secondsLeft % 60;

  if (m < 10) { m = "0" + m; }
  if (s < 10) { s = "0" + s; }

  document.getElementById("timerDisplay").innerHTML = m + ":" + s
}

function startTimer() {
  if (timerId !== null) { return; }
  timerId = setInterval(tick, 1000;
}

function tick() {
  secondsLeft--;
  showTime();

  if (secondsLeft <= 0) {
    pauseTimer();
  }
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  secondsLeft = 25 * 60;
  showTime();
}