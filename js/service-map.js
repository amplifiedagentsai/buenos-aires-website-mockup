(function () {
  var root = document.querySelector("[data-service-map]");
  if (!root) return;

  var svg = root.querySelector("[data-map-svg]");
  var picks = root.querySelector("[data-map-picks]");
  var selected = root.querySelector("[data-map-selected]");
  var mascot = root.querySelector("[data-map-mascot]");
  var label = root.querySelector(".map-hq-label");
  var spanish = document.documentElement.lang === "es";

  var bounds = { west: -115.43, east: -114.94, south: 35.98, north: 36.28 };
  function project(lat, lon) {
    return {
      x: ((lon - bounds.west) / (bounds.east - bounds.west)) * 100,
      y: ((bounds.north - lat) / (bounds.north - bounds.south)) * 100
    };
  }

  var hq = project(36.188304, -115.212299);
  var areas = [
    { id: "lv", name: "Las Vegas", lat: 36.1674, lon: -115.1484, rx: 16, ry: 13, dx: 1, dy: 7 },
    { id: "nlv", name: "North Las Vegas", lat: 36.214, lon: -115.1215, rx: 13, ry: 10, dx: 7, dy: -7 },
    { id: "hen", name: "Henderson", lat: 36.0395, lon: -115.025, rx: 14, ry: 11, dx: 5, dy: 4 },
    { id: "sum", name: "Summerlin", lat: 36.1913, lon: -115.3019, rx: 11, ry: 10, dx: 0, dy: 0 },
    { id: "gv", name: "Green Valley", lat: 36.042, lon: -115.0822, rx: 8, ry: 7, dx: -8, dy: -3 },
    { id: "par", name: "Paradise", lat: 36.080, lon: -115.1475, rx: 9, ry: 8, dx: 0, dy: 1 }
  ];

  function el(name, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }

  svg.appendChild(el("rect", { x: 0, y: 0, width: 100, height: 100, fill: "#000614" }));
  svg.appendChild(el("path", {
    d: "M8 78 C 22 70, 30 62, 38 48 S 52 28, 70 22",
    fill: "none", stroke: "#3ba1f3", "stroke-width": "1.1", "stroke-linecap": "round", opacity: "0.85"
  }));
  svg.appendChild(el("path", {
    d: "M18 18 C 34 30, 48 42, 62 58 S 78 78, 92 86",
    fill: "none", stroke: "#54b6ff", "stroke-width": "0.7", opacity: "0.7"
  }));
  svg.appendChild(el("path", {
    d: "M12 40 H 88",
    fill: "none", stroke: "#e97000", "stroke-width": "0.45", opacity: "0.8"
  }));

  var regions = {};
  areas.forEach(function (area) {
    var point = project(area.lat, area.lon);
    area.x = point.x;
    area.y = point.y;
    var group = el("g", { class: "map-region", "data-area": area.id, tabindex: "0", role: "button" });
    var blob = el("ellipse", {
      cx: point.x, cy: point.y, rx: area.rx, ry: area.ry,
      fill: "#3ba1f3", "fill-opacity": "0.28", stroke: "#54b6ff", "stroke-width": "0.6"
    });
    var text = el("text", {
      x: point.x + (area.dx || 0), y: point.y + (area.dy || 0), fill: "#f4f9fe", "font-size": area.name.length > 12 ? "2.5" : "3.1", "text-anchor": "middle", "font-weight": "700"
    });
    text.textContent = area.name;
    group.appendChild(blob);
    group.appendChild(text);
    svg.appendChild(group);
    regions[area.id] = group;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "map-pick";
    button.setAttribute("data-area", area.id);
    button.textContent = area.name;
    picks.appendChild(button);
  });

  var hqDot = el("circle", { cx: hq.x, cy: hq.y, r: 1.5, fill: "#ffb900" });
  svg.appendChild(hqDot);

  mascot.style.left = hq.x + "%";
  mascot.style.top = hq.y + "%";
  function placeHqLabel() {
    if (window.innerWidth < 680) {
      label.style.left = "8px";
      label.style.top = "auto";
      label.style.bottom = "8px";
    } else {
      label.style.bottom = "auto";
      label.style.left = Math.max(hq.x - 24, 3) + "%";
      label.style.top = Math.max(hq.y - 22, 3) + "%";
    }
  }
  placeHqLabel();
  window.addEventListener("resize", placeHqLabel);

  var bubble = root.querySelector("[data-mascot-bubble]");
  var closeBtn = root.querySelector("[data-mascot-close]");
  function placeBubble() {
    if (!bubble) return;
    bubble.style.left = Math.min(hq.x + 8, 58) + "%";
    bubble.style.top = Math.min(hq.y + 4, 62) + "%";
  }
  function setBubble(open) {
    if (!bubble) return;
    bubble.hidden = !open;
    mascot.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) placeBubble();
  }
  placeBubble();
  mascot.addEventListener("click", function () {
    mascot.classList.remove("is-tap");
    void mascot.offsetWidth;
    mascot.classList.add("is-tap");
    setBubble(bubble.hidden);
  });
  if (closeBtn) closeBtn.addEventListener("click", function () { setBubble(false); mascot.focus(); });
  root.querySelectorAll("[data-mascot-bubble] a, [data-mascot-bubble] [data-chat-open]").forEach(function (control) {
    control.addEventListener("click", function () { setBubble(false); });
  });

  function choose(id) {
    var area = areas.filter(function (item) { return item.id === id; })[0];
    if (!area) return;
    Object.keys(regions).forEach(function (key) {
      regions[key].classList.toggle("is-on", key === id);
    });
    picks.querySelectorAll("button").forEach(function (button) {
      button.classList.toggle("is-on", button.getAttribute("data-area") === id);
      button.setAttribute("aria-pressed", button.getAttribute("data-area") === id ? "true" : "false");
    });
    selected.textContent = spanish
      ? area.name + " está en el área de servicio. La sede está en 5200 Vegas Drive."
      : area.name + " is in the service area. Headquarters is at 5200 Vegas Drive.";
  }

  root.addEventListener("click", function (event) {
    var target = event.target.closest("[data-area]");
    if (target) choose(target.getAttribute("data-area"));
  });
  root.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    var target = event.target.closest("[data-area]");
    if (!target) return;
    event.preventDefault();
    choose(target.getAttribute("data-area"));
  });

  choose("lv");
})();
