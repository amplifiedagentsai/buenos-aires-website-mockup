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

  var range = document.querySelector("[data-cool-range]");
  var readout = document.querySelector("[data-cool-readout]");
  var hero = document.querySelector(".hero");
  function setCool(value) {
    var cool = Math.max(0, Math.min(1, value));
    if (range) range.value = String(Math.round(cool * 100));
    if (readout) readout.textContent = Math.round(112 - cool * 42) + "°F";
    if (hero) hero.style.setProperty("--cool", String(cool));
  }
  if (range) {
    setCool(Number(range.value) / 100);
    range.addEventListener("input", function () {
      setCool(Number(range.value) / 100);
    });
  }
  document.querySelectorAll("[data-cool-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCool(Number(btn.getAttribute("data-cool-set")) / 100);
    });
  });

  var mascot = document.querySelector("[data-hero-mascot]");
  if (!mascot) return;
  mascot.addEventListener("click", function () {
    mascot.classList.remove("is-tap");
    void mascot.offsetWidth;
    mascot.classList.add("is-tap");
  });
})();
