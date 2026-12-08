const form = document.getElementById("guess");
const input = document.getElementById("number");
const submit = document.getElementById("submit");
const result = document.getElementById("result");
const tries = document.getElementById("tries");
const restart = document.getElementById("restart");

let secret;
let count;

function start() {
  secret = Math.floor(Math.random() * 100) + 1;
  count = 0;
  result.textContent = "";
  tries.textContent = "Försök: 0";
  input.disabled = false;
  submit.disabled = false;
  input.value = "";
}

form.onsubmit = function (event) {
  event.preventDefault();
  if (input.disabled || input.value === "" || !input.checkValidity()) return;

  const guess = Number(input.value);
  count++;
  tries.textContent = "Försök: " + count;

  if (guess === secret) {
    result.textContent = "Rätt! Det var " + secret + ".";
    input.disabled = true;
    submit.disabled = true;
    restart.focus();
  } else {
    if (guess < secret) result.textContent = "För lågt. Gissa högre!";
    else result.textContent = "För högt. Gissa lägre!";
    input.select();
  }
};

restart.onclick = function () {
  start();
  input.focus();
};

start();
