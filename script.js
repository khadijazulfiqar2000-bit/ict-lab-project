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
var onBreak = false;
var sessions = 0;
var isFresh = true;

function showTime() {
  var m = Math.floor(secondsLeft / 60);
  var s = secondsLeft % 60;

  if (m < 10) { m = "0" + m; }
  if (s < 10) { s = "0" + s; }

  document.getElementById("timerDisplay").innerHTML = m + ":" + s
}
function setMode(isBreak) {
  var mins;
  onBreak = isBreak;
  if (isBreak) {
    mins = Number(document.getElementById"breakMinutes").value);
  } else {
    mins = Number(document.getElementById("studyMinute").value);
  }
  if (mins <= 0) {
    if (isBreak) { mins = 10; } else { mins = 25; }
  }
  secondsLeft = mins * 60;
  if (isBreak {
    document.getElementById("timerMode").innerHTML = "Break Time";
  } else {
    document.getElementById("timerMode").innerHTML = "Study Session";
  }
  isFresh = true;
  showTime();
}

function startTimer() {
  if (timerId !== null) { return; }
  timerId = setInterval(tick, 1000;
  {
    setMode(onBreak);
    isFresh = false;
  }
  document.getElementById("timerMsg").innerHTML = "";
  timerId = setInterval(tick, 1000;
}

function tick() {
  secondsLeft--;
  showTime();

  if (secondsLeft <= 0) {
    pauseTimer();
  var msg = document.getElementById("timerMsg");
    if (onBreak) {
      msg.innerHTML = "Break over! Ready for the next study session.";
      setMode(false);
    } else {
      sessions++;
      document.getElementById("sessionCount").innerHTML = "Sessions completed: " + session;
      msg.innerHTML = "Great work! Time for a break.";
      setMode(true);
    }
  }
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  setMode(onBreak);
  document.getElementById("timerMsg").innerHTML = "";
}
function startBreak() {
  pauseTimer();
  setMode(true);
  startTimer();
}
