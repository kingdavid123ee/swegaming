const quiz = document.getElementById("quiz");
const question = document.getElementById("question");
const input = document.getElementById("answer");
const feedback = document.getElementById("feedback");
const restart = document.getElementById("restart");

const total = 10;
let num = 1;
let score = 0;
let answer;

function random(max) {
  return Math.floor(Math.random() * max) + 1;
}

function newQuestion() {
  const a = random(10);
  let b = random(10);
  let sign;

  // Börja med plus, fortsätt med minus och avsluta med gånger.
  if (num <= 4) {
    sign = "+";
    answer = a + b;
  } else if (num <= 7) {
    b = random(a);
    sign = "−";
    answer = a - b;
  } else {
    sign = "×";
    answer = a * b;
  }

  question.textContent = "Fråga " + num + " av " + total + " · " + a + " " + sign + " " + b + " = ?";
  input.value = "";
}

quiz.onsubmit = function (event) {
  event.preventDefault();
  if (quiz.hidden || input.value === "") return;

  if (Number(input.value) === answer) {
    score++;
    feedback.textContent = "Snyggt, rätt svar!";
  } else {
    feedback.textContent = "Rätt svar var " + answer + ".";
  }

  if (num === total) {
    quiz.hidden = true;
    feedback.textContent += " Du fick " + score + " av " + total + " rätt.";
    restart.hidden = false;
    restart.focus();
  } else {
    num++;
    newQuestion();
    input.focus();
  }
};

restart.onclick = function () {
  num = 1;
  score = 0;
  feedback.textContent = "";
  restart.hidden = true;
  quiz.hidden = false;
  newQuestion();
  input.focus();
};

newQuestion();
