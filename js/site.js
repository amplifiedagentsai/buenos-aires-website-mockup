(function () {
  var root = document.documentElement;

  function stored(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  function currentTheme() {
    var params = new URLSearchParams(location.search);
    var q = params.get("theme");
    if (q === "dark" || q === "light") return q;
    var saved = stored("ba-theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist !== false) save("ba-theme", theme);
    var btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    var dark = theme === "dark";
    var spanish = root.lang === "es";
    btn.setAttribute("aria-label", dark
      ? (spanish ? "Cambiar a modo claro" : "Switch to light mode")
      : (spanish ? "Cambiar a modo oscuro" : "Switch to dark mode"));
    var label = btn.querySelector("[data-theme-label]");
    if (label) label.textContent = dark ? (spanish ? "Oscuro" : "Dark") : (spanish ? "Claro" : "Light");
    document.dispatchEvent(new CustomEvent("ba-theme", { detail: theme }));
  }

  var themeParam = new URLSearchParams(location.search).get("theme");
  applyTheme(currentTheme(), themeParam !== "dark" && themeParam !== "light");

  var pageLang = root.lang === "es" ? "es" : "en";
  var savedLang = stored("ba-lang");
  if (root.getAttribute("data-page") === "en-home" && savedLang === "es") {
    location.replace("es/");
    return;
  }
  if (!savedLang) save("ba-lang", pageLang);

  document.querySelectorAll(".lang-switch a").forEach(function (link) {
    link.addEventListener("click", function () {
      save("ba-lang", link.getAttribute("hreflang") === "es" ? "es" : "en");
    });
  });

  var themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  var menuBtn = document.querySelector("[data-menu]");
  var header = document.querySelector(".site-header");
  if (menuBtn && header) {
    menuBtn.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var form = document.querySelector("[data-quote-form]");
  if (form) {
    var success = document.querySelector("[data-success]");
    var error = document.querySelector("[data-form-error]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var required = ["firstName", "lastName", "phone", "email", "service"];
      var missing = required.some(function (name) {
        var field = form.elements[name];
        return !field || !String(field.value || "").trim();
      });
      var email = form.elements.email;
      var emailOk = email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email.value || "").trim());
      if (missing || !emailOk) {
        if (error) {
          error.hidden = false;
          error.classList.add("error");
          error.setAttribute("role", "alert");
        }
        return;
      }
      if (error) error.hidden = true;
      form.reset();
      form.classList.add("hidden");
      if (success) success.classList.add("show");
    });
    var again = document.querySelector("[data-again]");
    if (again) {
      again.addEventListener("click", function () {
        if (success) success.classList.remove("show");
        form.classList.remove("hidden");
      });
    }
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (root.getAttribute("data-home") === "true" && !reduceMotion) {
    document.body.classList.add("motion-on");
    var reveals = document.querySelectorAll("main .section, main .cool-section");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.16 });
      reveals.forEach(function (node) {
        node.classList.add("reveal");
        io.observe(node);
      });
    }

    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll("[data-tilt]").forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
          var rect = card.getBoundingClientRect();
          var x = (event.clientX - rect.left) / rect.width;
          var y = (event.clientY - rect.top) / rect.height;
          card.style.transform = "rotateX(" + ((0.5 - y) * 10).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 12).toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("pointerleave", function () {
          card.style.transform = "";
        });
      });
    }
  }
})();
