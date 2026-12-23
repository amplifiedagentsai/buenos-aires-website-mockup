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
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    if (!buttons.length) return;
    var dark = theme === "dark";
    var spanish = root.lang === "es";
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-label", dark
        ? (spanish ? "Cambiar a modo claro" : "Switch to light mode")
        : (spanish ? "Cambiar a modo oscuro" : "Switch to dark mode"));
      var label = btn.querySelector("[data-theme-label]");
      if (label) label.textContent = dark ? (spanish ? "Oscuro" : "Dark") : (spanish ? "Claro" : "Light");
    });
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

  document.querySelectorAll("[data-theme-toggle]").forEach(function (themeBtn) {
    themeBtn.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });

  var menuBtn = document.querySelector("[data-menu]");
  var header = document.querySelector(".site-header");
  if (menuBtn && header) {
    menuBtn.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("nav-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll("[data-quote-form]").forEach(function (form) {
    var wrap = form.parentElement;
    var success = wrap ? wrap.querySelector("[data-success]") : null;
    var error = form.querySelector("[data-form-error]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var required = Array.prototype.map.call(form.querySelectorAll("[required]"), function (field) {
        return field.name;
      });
      var missing = required.some(function (name) {
        var field = form.elements[name];
        return !field || !String(field.value || "").trim();
      });
      var email = form.elements.email;
      var emailOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email.value || "").trim());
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
    var again = wrap ? wrap.querySelector("[data-again]") : null;
    if (again) {
      again.addEventListener("click", function () {
        if (success) success.classList.remove("show");
        form.classList.remove("hidden");
      });
    }
  });

  var apptModal = document.querySelector("[data-appt-modal]");
  function setAppointment(open, city, service) {
    if (!apptModal) return;
    apptModal.hidden = !open;
    document.body.classList.toggle("appt-open", open);
    if (open) {
      var cityField = apptModal.querySelector('select[name="city"]');
      if (cityField && city) cityField.value = city;
      var serviceField = apptModal.querySelector('select[name="service"]');
      if (serviceField && service) serviceField.value = service;
      var first = apptModal.querySelector('input[name="firstName"]');
      if (first) first.focus();
    }
  }
  document.addEventListener("ba-appointment", function (event) {
    setAppointment(true, event.detail && event.detail.city, event.detail && event.detail.service);
  });
  document.querySelectorAll("[data-appt-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setAppointment(true, btn.getAttribute("data-city-name") || "", btn.getAttribute("data-service") || "");
    });
  });
  function quoteServiceFromHash(hash) {
    if (!hash) return "";
    if (hash === "#quote") return "";
    if (hash.indexOf("#quote-") === 0) return hash.slice(7);
    return null;
  }
  document.querySelectorAll('a[href="#quote"], a[href^="#quote-"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (!apptModal) return;
      event.preventDefault();
      setAppointment(true, "", link.getAttribute("data-service") || quoteServiceFromHash(link.getAttribute("href")) || "");
    });
  });
  document.querySelectorAll("a[data-show]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var show = link.getAttribute("data-show");
      if (!show) return;
      var target = document.querySelector("#services");
      if (!target) return;
      event.preventDefault();
      document.dispatchEvent(new CustomEvent("ba-show", { detail: show }));
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  var startHash = location.hash || "";
  var startService = quoteServiceFromHash(startHash);
  if (apptModal && startService !== null && startHash.indexOf("#quote") === 0) {
    setAppointment(true, "", startService || "");
  }
  if (apptModal) {
    apptModal.addEventListener("click", function (event) {
      if (event.target === apptModal || event.target.closest("[data-appt-close]")) setAppointment(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !apptModal.hidden) setAppointment(false);
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (root.getAttribute("data-home") === "true") {
    var hero = document.querySelector(".hero");
    var mobileBar = document.querySelector(".mobile-call");
    var mobileMq = window.matchMedia("(max-width: 767px)");
    function syncMobileBar() {
      if (!hero || !mobileBar || !mobileMq.matches) {
        root.classList.remove("mobile-bar-on");
        return;
      }
      root.classList.toggle("mobile-bar-on", hero.getBoundingClientRect().bottom <= 8);
    }
    syncMobileBar();
    window.addEventListener("scroll", syncMobileBar, { passive: true });
    window.addEventListener("resize", syncMobileBar);
    if (mobileMq.addEventListener) mobileMq.addEventListener("change", syncMobileBar);
    else if (mobileMq.addListener) mobileMq.addListener(syncMobileBar);
  }
  if (root.getAttribute("data-home") === "true" && !reduceMotion) {
    document.body.classList.add("motion-on");
    if (!document.querySelector("[data-why-vegas]")) {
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
    }

    if (!window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll("[data-tilt]").forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
          if (event.pointerType === "touch") return;
          var rect = card.getBoundingClientRect();
          var x = (event.clientX - rect.left) / rect.width;
          var y = (event.clientY - rect.top) / rect.height;
          card.style.transform = "perspective(1000px) rotateX(" + ((0.5 - y) * 10).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 12).toFixed(2) + "deg) translateY(-4px)";
        });
        card.addEventListener("pointerleave", function () {
          card.style.transform = "";
        });
      });
    }
  }
})();
