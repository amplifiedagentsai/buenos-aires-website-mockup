(function () {
  var root = document.querySelector("[data-problem-picker]");
  if (root) {
    var tiles = root.querySelectorAll("[data-problem]");
    var panels = root.querySelectorAll("[data-problem-panel]");
    function show(id) {
      tiles.forEach(function (tile) {
        var on = tile.getAttribute("data-problem") === id;
        tile.setAttribute("aria-pressed", on ? "true" : "false");
        tile.classList.toggle("is-on", on);
      });
      panels.forEach(function (panel) {
        var on = panel.getAttribute("data-problem-panel") === id;
        panel.hidden = !on;
        if (on) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
    tiles.forEach(function (tile) {
      tile.addEventListener("click", function () {
        show(tile.getAttribute("data-problem"));
      });
    });
  }

  var mascot = document.querySelector("[data-hero-mascot]");
  if (!mascot) return;
  mascot.addEventListener("click", function () {
    mascot.classList.remove("is-tap");
    void mascot.offsetWidth;
    mascot.classList.add("is-tap");
  });
})();
