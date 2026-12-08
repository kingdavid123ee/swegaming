const grid = document.getElementById("grid");
const columns = document.getElementById("columns");
const status = document.getElementById("status");
const restart = document.getElementById("restart");

const rows = 6;
const cols = 7;
const names = ["Röd", "Gul"];
const pieces = ["🔴", "🟡"];
let board;
let player;
let moves;
let done;

function start() {
  board = [];
  for (let r = 0; r < rows; r++) {
    board.push(Array(cols).fill(""));
  }

  player = 0;
  moves = 0;
  done = false;
  status.textContent = names[player] + " börjar.";
  draw();
}

function draw() {
  let html = "";
  for (let r = 0; r < rows; r++) {
    html += "<tr>";
    for (let c = 0; c < cols; c++) {
      const piece = board[r][c];
      html += "<td>" + (piece || "⚪") + "</td>";
    }
    html += "</tr>";
  }
  grid.innerHTML = html;

  for (let c = 0; c < cols; c++) {
    columns.children[c].firstChild.disabled = done || board[0][c] !== "";
  }
}

// Räkna likadana brickor åt båda hållen från brickan som just lagts.
function count(r, c, dr, dc, piece) {
  let n = 0;
  r += dr;
  c += dc;

  while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === piece) {
    n++;
    r += dr;
    c += dc;
  }

  return n;
}

function hasFour(r, c) {
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
  const piece = board[r][c];

  for (const [dr, dc] of directions) {
    const total = 1 + count(r, c, dr, dc, piece) + count(r, c, -dr, -dc, piece);
    if (total >= 4) return true;
  }
  return false;
}

function play(c) {
  if (done || board[0][c] !== "") return;

  let r = rows - 1;
  while (board[r][c] !== "") r--;

  board[r][c] = pieces[player];
  moves++;

  if (hasFour(r, c)) {
    status.textContent = names[player] + " vinner!";
    done = true;
  } else if (moves === rows * cols) {
    status.textContent = "Oavgjort!";
    done = true;
  } else {
    player = 1 - player;
    status.textContent = names[player] + " spelar.";
  }

  draw();
  if (done) restart.focus();
}

for (let c = 0; c < cols; c++) {
  const cell = document.createElement("th");
  cell.scope = "col";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = c + 1;
  btn.setAttribute("aria-label", "Släpp bricka i kolumn " + (c + 1));
  btn.onclick = function () {
    play(c);
  };
  cell.appendChild(btn);
  columns.appendChild(cell);
}

restart.onclick = start;
start();
