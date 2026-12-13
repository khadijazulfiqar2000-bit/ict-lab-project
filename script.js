"file for all the javascript" 
var tasks= []
function addTask() {
  var input = document.getElementById("taskInput");
  var msg = document.getElementById("taskMsg");
  var text = input.value.trim();

  if (text === "") {
    msg.className = "msg error";
    msg.innerHTML = "Please enter a task first.";
    return;
  }
  for (var i = 0; i < tasks.length; i++) {  
    if (tasks[i].text.toLowerCase() === text.toLowerCase()) {
      msg.className = "msg error";
      msg.innerHTML = "This task already exists.";
      return;
    }
  }
  tasks.push({  text: text, done: false } );
  input.value = "";
  msg.className = "msg success";
  msg.innerHTML = "Task added!";
  showTasks();
}
 function checkEnter(event) {        
  if (event.key === "Enter") { addTask(); }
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
  var list = document.getElementById("taskList");
  var html = "";
  var doneCount = 0;
  for (var i = 0; i < tasks.length; i++) {
    var cls = "";
  var label = "Done";
    if (tasks[i].done) { cls = "done"; label = "Undo"; doneCount++; } 

   html += '<li class="' + cls + '"><span>' + tasks[i].text +'</span><div>' +
        '<button onclick="toggleTask(' + i + ')">' + label + '</button> ' +
           '<button onclick="deleteTask(' + i + ')">Delete</button></div></li>';
  }

  list.innerHTML = html;
  var pending = tasks.length - doneCount;
document.getElementById("taskCounter").innerHTML =
  "Total: " + tasks.length + " | Pending: " + pending + " | Done: " + doneCount;
  var percent = tasks.length === 0 ? 0 : (doneCount / tasks.length) * 100;
  document.getElementById("taskBar").style.width = percent + "%";
  document.getElementById("statTotal").innerHTML = tasks.length;
  document.getElementById("statDone").innerHTML = doneCount;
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
    mins = Number(document.getElementById("breakMinutes").value);
  } else {
    mins = Number(document.getElementById("studyMinutes").value);
  }
    if (mins <= 0) { mins = isBreak ? 10 : 25; }
  secondsLeft = mins * 60;
  var badge = document.getElementById("timerMode");
  badge.innerHTML = isBreak ? "Break Time" : "Study Session";
  badge.className = isBreak ? "badge break" : "badge";
  document.getElementById("timerDisplay").className = isBreak ? "clock break" : "clock";
  isFresh = true;
  showTime();
}

function startTimer() {
  if (timerId !== null) { return; }
  if (isFresh){
    setMode(onBreak);
    isFresh = false;
  }
  document.getElementById("timerMsg").innerHTML = "";
  timerId = setInterval(tick, 1000);  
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
      document.getElementById("sessionCount").innerHTML = "Sessions completed: " + sessions;
      msg.className = "msg success";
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
function startStudy() {              
  pauseTimer();
  setMode(false);
  startTimer();
}
function startBreak() {
  pauseTimer();
  setMode(true);
  startTimer();
}
var courseCount = 4;  

function getGrade(marks) {           
  if (marks >= 80) { return "A"; }
  else if (marks >= 70) { return "B"; }
  else if (marks >= 60) { return "C"; }
  else if (marks >= 50) { return "D"; }
  else { return "F"; }
}

function getPoints(grade) {
  if (grade === "A") { return 4.0; }
  if (grade === "B") { return 3.0; }
  if (grade === "C") { return 2.0; }
  if (grade === "D") { return 1.0; }
  return 0.0;
}

function calculateGPA() {
  var totalPoints = 0;
  var totalCredits = 0;
  var result = document.getElementById("gpaResult");

  for (var i = 1; i <= courseCount; i++) {
    var credit = Number(document.getElementById("cCredit" + i).value);
    var marksText = document.getElementById("cMarks" + i).value;
    if (credit > 0 && marksText !== "") {      // only rows that are filled
      var marks = Number(marksText);
      if (marks < 0 || marks > 100) {
        result.innerHTML = "<span class='error'>Marks must be between 0 and 100.</span>";
        return;
      }
      var grade = getGrade(marks);
      document.getElementById("cGrade" + i).innerHTML = grade;
      totalPoints += getPoints(grade) * credit;
      totalCredits += credit;
    }
  }

  if (totalCredits === 0) {
    result.innerHTML = "<span class='error'>Enter credit hours and marks for at least one course.</span>";
    return;
  }
  var gpa = totalPoints / totalCredits;
  var remark;
  if (gpa >= 3.5) { remark = "Excellent! Keep it up!"; }
  else if (gpa >= 3.0) { remark = "Very good performance."; }
  else if (gpa >= 2.0) { remark = "Good, but you can improve."; }
  else { remark = "Needs more effort. You can do it!"; }

  result.innerHTML = '<div class="big">' + gpa.toFixed(2) + '</div>' +
    '<p>Total Credit Hours: ' + totalCredits + '</p><p>' + remark + '</p>';
  document.getElementById("statGpa").innerHTML = gpa.toFixed(2);
}

function resetGPA() {
  for (var i = 1; i <= courseCount; i++) {
    document.getElementById("cName" + i).value = "";
    document.getElementById("cCredit" + i).value = "";
    document.getElementById("cMarks" + i).value = "";
    document.getElementById("cGrade" + i).innerHTML = "-";
  }
  document.getElementById("gpaResult").innerHTML = "";
  document.getElementById("statGpa").innerHTML = "--";
}

var quotes = [
  "Success is the sum of small efforts repeated day after day.",
  "The secret of getting ahead is getting started.",
  "Do something today that your future self will thank you for.",
  "It always seems impossible until it is done.",
  "Don't watch the clock; do what it does. Keep going.",
  "Education is the most powerful weapon to change the world.",
  "Discipline is the bridge between goals and accomplishment.",
  "The expert in anything was once a beginner."
];
var authors = [
  "Robert Collier",
  "Mark Twain",
  "Sean Patrick Flanery",
  "Nelson Mandela",
  "Sam Levenson",
  "Nelson Mandela",
  "Jim Rohn",
  "Helen Hayes"
];
var quoteIndex = 0;

function newQuote() {
  document.getElementById("quoteText").innerHTML = '"' + quotes[quoteIndex] + '"';
  document.getElementById("quoteAuthor").innerHTML = "- " + authors[quoteIndex];
  quoteIndex = (quoteIndex + 1) % quotes.length;  
}
function sendFeedback() {
  var name = document.getElementById("fName").value.trim();
  var email = document.getElementById("fEmail").value.trim();
  var text = document.getElementById("fMsg").value.trim();
  var msg = document.getElementById("feedbackMsg");
  if (name === "" || email === "" || text === "") {
    msg.className = "msg error";
    msg.innerHTML = "Please fill in all fields.";
    return;
  }
  msg.className = "msg success";
  msg.innerHTML = "Thank you, " + name + "! Your feedback has been received.";
  document.getElementById("fMsg").value = "";
}
function showGreeting() {
  var hour = new Date().getHours();
  var text;
  if (hour < 12) { text = "Good morning!"; }
  else if (hour < 18) { text = "Good afternoon!"; }
  else { text = "Good evening!"; }
  document.getElementById("greeting").innerHTML = text;
}

showGreeting();
newQuote();      
showTime();
