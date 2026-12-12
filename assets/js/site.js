// Signal-chain filter on the home page. Without JavaScript every project still shows.
(function () {
  var buttons = document.querySelectorAll(".chain__node button[data-stage]");
  if (!buttons.length) return;
  var cards = document.querySelectorAll(".pcard");
  var status = document.querySelector(".projects__status");
  var reset = document.querySelector("[data-stage-reset]");

  function apply(stage, name) {
    var shown = 0;
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.stage === stage));
    });
    cards.forEach(function (c) {
      var match = !stage || c.dataset.stages.split(" ").indexOf(stage) !== -1;
      c.hidden = !match;
      if (match) shown++;
    });
    status.textContent = stage
      ? "Showing " + shown + " of " + cards.length + " that cover " + name.toLowerCase()
      : "";
    reset.hidden = !stage;
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") === "true";
      apply(on ? null : b.dataset.stage, b.querySelector(".chain__name").textContent);
    });
  });
  reset.addEventListener("click", function () { apply(null); });
})();
