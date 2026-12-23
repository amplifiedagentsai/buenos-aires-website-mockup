(function () {
  var root = document.querySelector("[data-showcase]");
  if (!root) return;

  var items = Array.prototype.slice.call(root.querySelectorAll("[data-show-item]"));
  var badge = root.querySelector("[data-show-badge]");
  var visual = root.querySelector("[data-show-visual]");
  var inset = root.querySelector("[data-show-inset]");

  function open(id) {
    items.forEach(function (item) {
      var on = item.getAttribute("data-show-item") === id;
      item.classList.toggle("is-open", on);
      var btn = item.querySelector("[data-show-toggle]");
      var panel = item.querySelector("[data-show-panel]");
      if (btn) btn.setAttribute("aria-expanded", on ? "true" : "false");
      if (panel) panel.hidden = !on;
      if (on) {
        if (badge) badge.textContent = item.getAttribute("data-badge") || "";
        if (visual) {
          visual.src = item.getAttribute("data-visual") || visual.src;
          visual.alt = item.getAttribute("data-visual-alt") || "";
        }
        if (inset) {
          inset.src = item.getAttribute("data-inset") || inset.src;
          inset.alt = item.getAttribute("data-inset-alt") || "";
        }
      }
    });
  }

  items.forEach(function (item) {
    var btn = item.querySelector("[data-show-toggle]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      open(item.getAttribute("data-show-item"));
    });
  });

  document.addEventListener("ba-show", function (event) {
    if (event.detail) open(String(event.detail));
  });

  var hash = (location.hash || "").replace("#", "");
  if (hash.indexOf("show-") === 0) open(hash.slice(5));
})();
