function byId(id) {
  return document.getElementById(id);
}

const login = byId("login");
const reg = byId("register");

function logIn(event) {
  event.preventDefault();

  const name = byId("username").value.trim().toLowerCase();
  const pass = byId("password").value;
  const msg = byId("message");

  if (name === "spelare" && pass === "arcade123") {
    window.location.href = "index.html";
    return;
  }

  try {
    const player = findPlayer(getPlayers(), name);

    if (player && player.pass === pass) {
      window.location.href = "index.html";
      return;
    }

    msg.textContent = "Fel användarnamn eller lösenord.";
  } catch {
    msg.textContent = "Det gick inte att läsa demokontot i den här webbläsaren.";
  }
}

function signUp(event) {
  event.preventDefault();

  const name = byId("new-username").value.trim().toLowerCase();
  const pass = byId("new-password").value;
  const game = byId("favorite").value;
  const msg = byId("register-message");

  if (name === "" || pass.length < 6) {
    msg.textContent = "Välj ett användarnamn och minst sex tecken till lösenordet.";
    return;
  }

  try {
    const list = getPlayers();

    if (name === "spelare" || findPlayer(list, name)) {
      msg.textContent = "Användarnamnet är redan upptaget.";
      return;
    }

    list.push({ name: name, pass: pass, favorite: game });
    localStorage.setItem("swegames-demo-players", JSON.stringify(list));
    reg.reset();
    msg.textContent = "Demokontot är skapat. Du kan logga in nu.";
  } catch {
    msg.textContent = "Det gick inte att spara ett demokonto i den här webbläsaren.";
  }
}

// Läs demokonton som sparats i webbläsaren.
function getPlayers() {
  const saved = localStorage.getItem("swegames-demo-players");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function findPlayer(list, name) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].name === name) {
      return list[i];
    }
  }
  return null;
}

// Varje sida har bara ett av formulären.
if (login) login.onsubmit = logIn;
if (reg) reg.onsubmit = signUp;
