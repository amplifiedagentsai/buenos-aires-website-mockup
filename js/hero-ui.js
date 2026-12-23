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

  var stage = document.querySelector("[data-mascot-stage]");
  var tilt = document.querySelector("[data-mascot-tilt]");
  var canvas = document.querySelector("[data-mascot-breeze]");
  var mascot = document.querySelector("[data-hero-mascot]");
  if (!stage || !tilt || !mascot) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canTilt = window.matchMedia("(hover: hover) and (min-width: 981px)").matches;
  var pulseTimer = 0;

  function pulse() {
    stage.classList.remove("is-pulse");
    void stage.offsetWidth;
    stage.classList.add("is-pulse");
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(function () {
      stage.classList.remove("is-pulse");
    }, 780);
  }

  mascot.addEventListener("click", function () {
    pulse();
    document.dispatchEvent(new CustomEvent("ba-appointment"));
  });

  if (!reduce && canTilt) {
    stage.addEventListener("pointermove", function (event) {
      var rect = stage.getBoundingClientRect();
      var x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      var y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      tilt.style.transform = "rotateX(" + (-y * 8).toFixed(2) + "deg) rotateY(" + (x * 11).toFixed(2) + "deg)";
    });
    stage.addEventListener("pointerleave", function () {
      tilt.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  if (!canvas || reduce) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var particles = [];
  var running = true;
  var width = 0;
  var height = 0;

  function resize() {
    var rect = stage.getBoundingClientRect();
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function spawn(count) {
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.8 + Math.random() * 1.8,
        vx: -0.00035 - Math.random() * 0.00055,
        vy: -0.00018 - Math.random() * 0.00042,
        a: 0.18 + Math.random() * 0.42,
        gold: Math.random() > 0.78
      });
    }
  }

  resize();
  spawn(window.innerWidth < 760 ? 18 : 28);
  window.addEventListener("resize", resize);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting && !document.hidden;
    }, { threshold: 0.05 }).observe(stage);
  }
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
  });

  function frame() {
    requestAnimationFrame(frame);
    if (!running) return;
    ctx.clearRect(0, 0, width, height);
    particles.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -0.05) p.x = 1.05;
      if (p.y < -0.05) p.y = 1.05;
      ctx.beginPath();
      ctx.fillStyle = p.gold
        ? "rgba(255, 185, 0, " + p.a + ")"
        : "rgba(84, 182, 255, " + p.a + ")";
      ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  frame();
})();
