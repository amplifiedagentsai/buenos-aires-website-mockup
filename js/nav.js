(function () {
  var header = document.querySelector(".site-header");
  if (!header) return;

  var items = Array.prototype.slice.call(header.querySelectorAll(".nav-item"));
  var desktop = window.matchMedia("(min-width: 1121px)");

  function closeAll(except) {
    items.forEach(function (item) {
      if (item === except) return;
      item.classList.remove("is-open");
      var btn = item.querySelector(".nav-parent");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function setOpen(item, open) {
    item.classList.toggle("is-open", open);
    var btn = item.querySelector(".nav-parent");
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  items.forEach(function (item) {
    var btn = item.querySelector(".nav-parent");
    if (!btn) return;
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      var open = !item.classList.contains("is-open");
      closeAll(item);
      setOpen(item, open);
    });
    item.addEventListener("mouseenter", function () {
      if (!desktop.matches) return;
      closeAll(item);
      setOpen(item, true);
    });
    item.addEventListener("mouseleave", function () {
      if (!desktop.matches) return;
      setOpen(item, false);
    });
  });

  document.addEventListener("click", function (event) {
    if (!header.contains(event.target)) closeAll();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAll();
  });

  header.querySelectorAll(".nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeAll();
      header.classList.remove("nav-open");
      var menuBtn = header.querySelector("[data-menu]");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    });
  });
  window.addEventListener("scroll", function () {
    if (desktop.matches) closeAll();
  }, { passive: true });
})();
