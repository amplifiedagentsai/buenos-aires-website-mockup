(function () {
  var root = document.documentElement;
  if (root.getAttribute("data-home") !== "true") return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pinMq = window.matchMedia("(min-width: 981px)");
  var progressBar = document.querySelector("[data-scroll-progress]");
  var hero = document.querySelector(".hero");
  var heroBg = document.querySelector(".hero-bg");
  var whoVisual = document.querySelector("[data-who-visual]");
  var whoCircle = document.querySelector("[data-who-circle]");
  var whoOrbLg = document.querySelector('[data-who-orb="lg"]');
  var whoOrbSm = document.querySelector('[data-who-orb="sm"]');
  var showcase = document.querySelector("[data-why-vegas]");
  var track = document.querySelector("[data-why-track]");
  var stage = document.querySelector("[data-why-stage]");
  var frame = document.querySelector("[data-why-frame]");
  var bar = document.querySelector("[data-why-bar]");
  var beats = Array.prototype.slice.call(document.querySelectorAll("[data-why-beat]"));
  var chapters = Array.prototype.slice.call(document.querySelectorAll("[data-why-chapter]"));
  var ticking = false;
  var stickyTop = 88;

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function pageProgress() {
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / max, 0, 1);
  }

  function updateProgressBar() {
    if (!progressBar) return;
    progressBar.style.width = (pageProgress() * 100).toFixed(2) + "%";
  }

  var heroBorn = performance.now();
  function updateHero() {
    if (!hero || !heroBg || reduceMotion) return;
    var rect = hero.getBoundingClientRect();
    var p = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
    var breath = 1 + 0.06 * (0.5 + 0.5 * Math.sin((performance.now() - heroBorn) / 4200));
    var scale = breath + p * 0.02;
    var y = p * 26;
    heroBg.style.transform = "translate3d(0," + y.toFixed(2) + "px,0) scale(" + scale.toFixed(4) + ")";
  }

  function updateWho() {
    if (!whoVisual || !whoCircle || reduceMotion) return;
    var rect = whoVisual.getBoundingClientRect();
    var view = window.innerHeight || 1;
    var travel = clamp((view - rect.top) / (view + rect.height), 0, 1);
    var pop = clamp((view * 0.88 - rect.top) / (view * 0.42), 0, 1);
    var scale = 0.86 + easeOut(pop) * 0.14;
    var y = (0.5 - travel) * 26;
    whoCircle.style.transform = "translate3d(0," + y.toFixed(2) + "px,0) scale(" + scale.toFixed(4) + ")";
    if (whoOrbLg) whoOrbLg.style.transform = "translate3d(0," + ((0.5 - travel) * -48).toFixed(2) + "px,0)";
    if (whoOrbSm) whoOrbSm.style.transform = "translate3d(0," + ((0.5 - travel) * 40).toFixed(2) + "px,0)";
  }

  function trackMetrics() {
    if (!track || !stage) return null;
    var rect = track.getBoundingClientRect();
    var trackTop = window.scrollY + rect.top;
    var travel = Math.max(1, track.offsetHeight - stage.offsetHeight);
    var start = trackTop - stickyTop;
    return { start: start, travel: travel };
  }

  function showcaseProgress() {
    var metrics = trackMetrics();
    if (!metrics) return 0;
    return clamp((window.scrollY - metrics.start) / metrics.travel, 0, 1);
  }

  function beatIndex(progress) {
    if (progress < 0.34) return 0;
    if (progress < 0.68) return 1;
    return 2;
  }

  function beatWindow(index) {
    if (index === 0) return [0, 0.34];
    if (index === 1) return [0.34, 0.68];
    return [0.68, 1];
  }

  function localProgress(progress, index) {
    var range = beatWindow(index);
    return clamp((progress - range[0]) / (range[1] - range[0]), 0, 1);
  }

  function fadeFor(progress, index) {
    var range = beatWindow(index);
    var fade = 0.05;
    if (progress < range[0] - fade || progress > range[1] + fade) return 0;
    if (progress < range[0]) return clamp((progress - (range[0] - fade)) / fade, 0, 1);
    if (progress > range[1] && index < 2) return clamp(1 - (progress - range[1]) / fade, 0, 1);
    return 1;
  }

  function setChapter(index) {
    chapters.forEach(function (chapter, i) {
      chapter.classList.toggle("is-on", i === index);
    });
  }

  function resetStackedShowcase() {
    if (frame) {
      frame.style.transform = "";
      frame.style.boxShadow = "";
    }
    if (bar) bar.style.height = "0%";
    beats.forEach(function (beat) {
      beat.classList.add("is-live");
      beat.style.opacity = "";
      beat.style.transform = "";
      beat.querySelectorAll(".why-pill").forEach(function (pill) {
        pill.style.opacity = "";
        pill.style.transform = "";
      });
    });
  }

  function updateShowcase() {
    if (!showcase || !track || !stage || !frame) return;
    if (reduceMotion || !pinMq.matches) {
      resetStackedShowcase();
      return;
    }
    var progress = showcaseProgress();
    var active = beatIndex(progress);
    var frameScale = 0.84 + progress * 0.22;
    var rotY = (progress - 0.5) * 16;
    var rotX = (0.5 - progress) * 9;
    frame.style.transform = "perspective(1400px) rotateX(" + rotX.toFixed(2) + "deg) rotateY(" + rotY.toFixed(2) + "deg) scale(" + frameScale.toFixed(4) + ")";
    frame.style.boxShadow = "0 28px 60px rgba(0,6,20,0.38), 0 0 " + (28 + progress * 36).toFixed(0) + "px rgba(84,182,255," + (0.22 + progress * 0.28).toFixed(2) + "), 0 0 " + (18 + progress * 24).toFixed(0) + "px rgba(233,112,0," + (0.16 + progress * 0.22).toFixed(2) + ")";
    if (bar) bar.style.height = (progress * 100).toFixed(2) + "%";
    setChapter(active);

    beats.forEach(function (beat, index) {
      var fade = fadeFor(progress, index);
      var local = localProgress(progress, index);
      var scale = 0.88 + easeOut(local) * 0.15;
      beat.classList.toggle("is-live", fade > 0.08);
      beat.style.opacity = fade.toFixed(3);
      beat.style.transform = "scale(" + scale.toFixed(4) + ")";
      beat.querySelectorAll(".why-pill").forEach(function (pill, pillIndex) {
        var t = easeOut(clamp((local - pillIndex * 0.12) / 0.3, 0, 1)) * fade;
        var dx = pillIndex === 1 ? 28 : -28;
        pill.style.opacity = t.toFixed(3);
        pill.style.transform = "translate3d(" + ((1 - t) * dx).toFixed(2) + "px," + ((1 - t) * 18).toFixed(2) + "px," + ((1 - t) * 48).toFixed(2) + "px) rotateY(" + ((1 - t) * (pillIndex === 1 ? 18 : -18)).toFixed(2) + "deg) scale(" + (0.82 + t * 0.18).toFixed(3) + ")";
      });
    });
  }

  function scrollToBeat(index) {
    if (!track || !stage) return;
    if (reduceMotion || !pinMq.matches) {
      var targetBeat = beats[index];
      if (targetBeat) targetBeat.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      return;
    }
    var metrics = trackMetrics();
    if (!metrics) return;
    var mid = [0.17, 0.51, 0.84][index] || 0;
    var top = metrics.start + mid * metrics.travel;
    window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
  }

  function frameLoop() {
    ticking = false;
    updateProgressBar();
    updateHero();
    updateWho();
    updateShowcase();
  }

  function requestTick() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(frameLoop);
  }

  function countUp(node) {
    if (node.getAttribute("data-counted") === "true") return;
    node.setAttribute("data-counted", "true");
    var target = parseFloat(node.getAttribute("data-count"));
    if (!isFinite(target)) return;
    var decimals = parseInt(node.getAttribute("data-decimals") || "0", 10);
    var suffix = node.getAttribute("data-suffix") || "";
    var prefix = node.getAttribute("data-prefix") || "";
    if (reduceMotion) {
      node.textContent = prefix + target.toFixed(decimals) + suffix;
      return;
    }
    var start = performance.now();
    var duration = 1100;
    function tick(now) {
      var t = clamp((now - start) / duration, 0, 1);
      var value = target * easeOut(t);
      node.textContent = prefix + value.toFixed(decimals) + suffix;
      if (t < 1) window.requestAnimationFrame(tick);
      else node.textContent = prefix + target.toFixed(decimals) + suffix;
    }
    window.requestAnimationFrame(tick);
  }

  function setupPops() {
    var pops = Array.prototype.slice.call(document.querySelectorAll("[data-pop]"));
    pops.forEach(function (node) {
      var delay = node.getAttribute("data-pop-delay");
      if (delay) node.style.setProperty("--pop-delay", delay + "ms");
    });
    if (reduceMotion || !("IntersectionObserver" in window)) {
      pops.forEach(function (node) { node.classList.add("in"); });
      document.querySelectorAll("[data-count]").forEach(countUp);
      return;
    }
    document.body.classList.add("motion-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        entry.target.querySelectorAll("[data-count]").forEach(countUp);
        if (entry.target.hasAttribute("data-count")) countUp(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    pops.forEach(function (node) { io.observe(node); });

    var countIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        countIo.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(function (node) { countIo.observe(node); });
  }

  chapters.forEach(function (chapter) {
    chapter.addEventListener("click", function () {
      scrollToBeat(parseInt(chapter.getAttribute("data-why-chapter"), 10) || 0);
    });
  });

  var lead = document.querySelector("[data-hero-tilt]");
  if (lead && !reduceMotion) {
    lead.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var rect = lead.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width;
      var y = (event.clientY - rect.top) / rect.height;
      lead.style.transform = "perspective(1100px) rotateX(" + ((0.5 - y) * 12).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 14).toFixed(2) + "deg) translateY(-4px)";
      lead.style.setProperty("--sheen-x", (x * 100).toFixed(1) + "%");
      lead.style.setProperty("--sheen-y", (y * 100).toFixed(1) + "%");
    });
    lead.addEventListener("pointerleave", function () {
      lead.style.transform = "";
    });
  }

  function breathe() {
    if (reduceMotion) return;
    updateHero();
    window.requestAnimationFrame(breathe);
  }

  setupPops();
  frameLoop();
  if (!reduceMotion) window.requestAnimationFrame(breathe);
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick);
  if (pinMq.addEventListener) pinMq.addEventListener("change", requestTick);
  else if (pinMq.addListener) pinMq.addListener(requestTick);
})();
