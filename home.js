const cards = document.querySelectorAll("a.game-card");

for (const card of cards) {
  const info = card.querySelector(".game-info");
  let hover = false;
  let focus = false;

  function showInfo() {
    info.hidden = !hover && !focus;
  }

  card.onmouseenter = function () {
    hover = true;
    showInfo();
  };

  card.onmouseleave = function () {
    hover = false;
    showInfo();
  };

  card.onfocus = function () {
    focus = true;
    showInfo();
  };

  card.onblur = function () {
    focus = false;
    showInfo();
  };
}
