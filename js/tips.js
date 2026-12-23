(function () {
  var root = document.querySelector("[data-tips]");
  if (!root) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll("[role='tab']"));
  var panels = Array.prototype.slice.call(root.querySelectorAll("[role='tabpanel']"));

  function show(id) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("aria-controls") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== id;
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      show(tab.getAttribute("aria-controls"));
    });
  });
})();
