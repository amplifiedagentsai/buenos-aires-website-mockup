(function () {
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || reduce.matches) return;

  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/js\/cursor-mascot\.js.*$/, "") : "";
  var mascot = document.createElement("img");
  mascot.className = "cursor-mascot";
  mascot.src = base + "assets/mascot-hq.png";
  mascot.alt = "";
  mascot.setAttribute("aria-hidden", "true");

  var canvas = document.createElement("canvas");
  canvas.className = "cursor-breeze";
  canvas.setAttribute("aria-hidden", "true");
  var ctx = canvas.getContext("2d");

  document.body.appendChild(canvas);
  document.body.appendChild(mascot);

  var mouseX = -40;
  var mouseY = -40;
  var x = -40;
  var y = -40;
  var seen = false;
  var dimmed = false;
  var particles = [];
  var colors = ["rgba(84, 182, 255, 0.9)", "rgba(255, 185, 0, 0.82)", "rgba(59, 161, 243, 0.75)"];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function quietTarget(node) {
    if (!node || !node.closest) return false;
    return !!node.closest("input, textarea, select, [contenteditable='true'], .chat-panel, .chat-form, [data-appt-modal], .appt-modal, dialog");
  }

  function setDim(next) {
    dimmed = next || document.body.classList.contains("appt-open");
    mascot.classList.toggle("is-dim", dimmed);
    canvas.classList.toggle("is-dim", dimmed);
  }

  function spawn(px, py) {
    if (particles.length >= 12) particles.shift();
    particles.push({
      x: px + (Math.random() * 16 - 8),
      y: py + (Math.random() * 16 - 8),
      vx: Math.random() * 0.7 - 0.35,
      vy: Math.random() * 0.5 - 0.18,
      life: 1,
      size: 2.1 + Math.random() * 2.6,
      color: colors[particles.length % colors.length]
    });
  }

  function frame() {
    x += (mouseX - x) * 0.16;
    y += (mouseY - y) * 0.16;
    mascot.style.transform = "translate3d(" + (x + 18) + "px, " + (y + 20) + "px, 0)";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!dimmed) {
      particles = particles.filter(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.045;
        if (p.life <= 0) return false;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;
    } else {
      particles = [];
    }
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (event) {
    if (event.pointerType && event.pointerType !== "mouse") return;
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (!seen) {
      seen = true;
      x = mouseX;
      y = mouseY;
      mascot.classList.add("is-on");
    }
    setDim(quietTarget(event.target));
    if (!dimmed) spawn(mouseX, mouseY);
  }, { passive: true });
  document.addEventListener("pointerleave", function () {
    mascot.classList.remove("is-on");
  });
  requestAnimationFrame(frame);
})();
