(function () {
  var stage = document.querySelector("[data-hero-stage]");
  var canvas = document.querySelector("[data-hero-canvas]");
  var range = document.querySelector("[data-cool-range]");
  var readout = document.querySelector("[data-cool-readout]");
  if (!stage || !canvas) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cool = range ? Number(range.value) / 100 : 0.72;
  var hero = document.querySelector(".hero");

  function tempFor(value) {
    return Math.round(112 - value * 42);
  }

  function syncReadout() {
    if (readout) readout.textContent = tempFor(cool) + "°F";
    stage.style.setProperty("--cool", String(cool));
    if (hero) hero.style.setProperty("--cool", String(cool));
  }
  syncReadout();

  function setCool(value) {
    cool = Math.max(0, Math.min(1, value));
    if (range) range.value = String(Math.round(cool * 100));
    syncReadout();
  }

  if (range) {
    range.addEventListener("input", function () {
      setCool(Number(range.value) / 100);
    });
  }
  document.querySelectorAll("[data-cool-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCool(Number(btn.getAttribute("data-cool-set")) / 100);
    });
  });

  function fail() {
    stage.classList.add("no-webgl");
  }

  if (!window.THREE) {
    fail();
    return;
  }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: window.innerWidth > 700, alpha: true });
  } catch (e) {
    fail();
    return;
  }
  if (!renderer.getContext()) {
    fail();
    return;
  }

  stage.classList.add("webgl");
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
  var mobile = window.innerWidth < 760;
  camera.position.set(0.02, 1.15, mobile ? 5.35 : 4.85);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6));

  scene.add(new THREE.HemisphereLight(0xd7efff, 0x000614, 1.15));
  var key = new THREE.DirectionalLight(0xffffff, 1.35);
  key.position.set(2.4, 3.2, 3.4);
  scene.add(key);
  var rim = new THREE.DirectionalLight(0x54b6ff, 0.85);
  rim.position.set(-3, 1.2, -2);
  scene.add(rim);
  var warmLight = new THREE.PointLight(0xe07b00, 0.4, 8);
  warmLight.position.set(1.6, 0.2, 1.8);
  scene.add(warmLight);

  var unit = new THREE.Group();
  scene.add(unit);

  var navy = new THREE.MeshStandardMaterial({ color: 0x000614, metalness: 0.35, roughness: 0.42 });
  var shell = new THREE.MeshStandardMaterial({ color: 0xd7ecff, metalness: 0.22, roughness: 0.34 });
  var blue = new THREE.MeshStandardMaterial({ color: 0x3ba1f3, metalness: 0.25, roughness: 0.32 });
  var sky = new THREE.MeshStandardMaterial({ color: 0x54b6ff, metalness: 0.2, roughness: 0.28 });
  var orange = new THREE.MeshStandardMaterial({ color: 0xe97000, metalness: 0.2, roughness: 0.4 });
  var gold = new THREE.MeshStandardMaterial({ color: 0xffb900, metalness: 0.45, roughness: 0.3 });
  var finMat = new THREE.MeshStandardMaterial({ color: 0x8fd0fb, metalness: 0.15, roughness: 0.45 });

  var body = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.15, 1.7), shell);
  body.position.y = 0.15;
  unit.add(body);

  var base = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.12, 1.86), navy);
  base.position.y = -0.48;
  unit.add(base);

  var band = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.1, 1.74), orange);
  band.position.y = -0.28;
  unit.add(band);

  var finCount = mobile ? 10 : 16;
  for (var i = 0; i < finCount; i++) {
    var fin = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.78, 1.52), finMat);
    fin.position.set(-0.78 + (i * 1.56) / (finCount - 1), 0.12, 0);
    unit.add(fin);
  }

  var grille = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.045, 10, 36), navy);
  grille.rotation.x = Math.PI / 2;
  grille.position.y = 0.76;
  unit.add(grille);

  var fan = new THREE.Group();
  fan.position.y = 0.78;
  unit.add(fan);
  var hub = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 16), gold);
  fan.add(hub);
  for (var b = 0; b < 5; b++) {
    var blade = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.14), sky);
    blade.position.x = 0.28;
    var pivot = new THREE.Group();
    pivot.rotation.y = (b * Math.PI * 2) / 5;
    pivot.add(blade);
    fan.add(pivot);
  }

  var badge = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.04), blue);
  badge.position.set(0, 0.18, 0.87);
  unit.add(badge);

  var shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.35, 28),
    new THREE.MeshBasicMaterial({ color: 0x000614, transparent: true, opacity: 0.28 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.56;
  scene.add(shadow);

  var particleCount = mobile ? 42 : 90;
  var positions = new Float32Array(particleCount * 3);
  var seeds = [];
  for (var p = 0; p < particleCount; p++) {
    seeds.push({
      a: Math.random() * Math.PI * 2,
      r: 0.15 + Math.random() * 0.7,
      y: Math.random(),
      s: 0.35 + Math.random() * 0.8
    });
    positions[p * 3 + 1] = 0.9;
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  var pMat = new THREE.PointsMaterial({
    color: 0x54b6ff,
    size: mobile ? 0.045 : 0.035,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
  });
  var points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  var pointer = { x: 0, y: 0 };
  var target = { x: 0.35, y: 0.15 };
  stage.addEventListener("pointermove", function (event) {
    var rect = stage.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  });
  stage.addEventListener("pointerleave", function () {
    pointer.x = 0;
    pointer.y = 0;
  });

  function resize() {
    var w = stage.clientWidth || 320;
    var h = stage.clientHeight || 320;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.05 }).observe(stage);
  }

  var clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    var dt = Math.min(clock.getDelta(), 0.05);
    var scroll = Math.min(window.scrollY / 700, 1);
    target.x += ((pointer.x * 0.55 + 0.28) - target.x) * 0.08;
    target.y += ((-pointer.y * 0.28 + 0.08 + scroll * 0.25) - target.y) * 0.08;
    unit.rotation.y = target.x;
    unit.rotation.x = target.y * 0.35;
    unit.position.y = (mobile ? 0.42 : 0.48) + Math.sin(clock.elapsedTime * 1.1) * (reduce ? 0 : 0.04);

    var speed = reduce ? 0 : 1.2 + cool * 7;
    fan.rotation.y += speed * dt;

    var warm = new THREE.Color(0xe07b00);
    var cold = new THREE.Color(0x54b6ff);
    pMat.color.copy(warm).lerp(cold, cool);
    warmLight.intensity = 0.85 * (1 - cool);
    rim.intensity = 0.35 + cool * 0.9;

    var attr = pGeo.getAttribute("position");
    for (var i = 0; i < particleCount; i++) {
      var seed = seeds[i];
      if (!reduce) seed.y += dt * seed.s * (0.35 + cool * 1.4);
      if (seed.y > 1) seed.y = 0;
      var rise = seed.y;
      attr.array[i * 3] = Math.cos(seed.a + rise * 2) * seed.r * (0.4 + rise);
      attr.array[i * 3 + 1] = 0.85 + rise * 1.35;
      attr.array[i * 3 + 2] = Math.sin(seed.a + rise * 2) * seed.r * (0.4 + rise);
    }
    attr.needsUpdate = true;
    renderer.render(scene, camera);
  }

  if (reduce) {
    renderer.render(scene, camera);
    stage.classList.add("static-3d");
  }
  frame();
})();
