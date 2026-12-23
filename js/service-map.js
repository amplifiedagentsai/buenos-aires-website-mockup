(function () {
  var root = document.querySelector("[data-coverage-map]");
  if (!root) return;

  var spanish = root.getAttribute("data-lang") === "es";
  var status = root.querySelector("[data-cover-status]");
  var apptBtn = root.querySelector("[data-appt-open]");
  var input = root.querySelector("[data-cover-input]");
  var form = root.querySelector("[data-cover-form]");
  var reset = root.querySelector("[data-cover-reset]");
  var mascot = root.getAttribute("data-mascot") || "assets/mascot-hq.png";
  var hq = [36.1881, -115.2116];
  var valley = [
    [36.318, -115.342],
    [36.322, -115.168],
    [36.268, -115.062],
    [36.168, -114.988],
    [36.048, -114.968],
    [35.982, -115.042],
    [35.968, -115.188],
    [36.022, -115.322],
    [36.128, -115.378],
    [36.228, -115.388]
  ];

  var cities = [
    { id: "lv", name: "Las Vegas", lat: 36.1716, lng: -115.1391, side: "right", zips: ["89101", "89102", "89104", "89106", "89107", "89108", "89110", "89122", "89128", "89142", "89156"] },
    { id: "nlv", name: "North Las Vegas", lat: 36.1989, lng: -115.1175, side: "right", zips: ["89030", "89031", "89032", "89081", "89084", "89085", "89086", "89087"] },
    { id: "hen", name: "Henderson", lat: 36.0395, lng: -114.9817, side: "left", zips: ["89002", "89011", "89015", "89044", "89074"] },
    { id: "sum", name: "Summerlin", lat: 36.1510, lng: -115.3330, side: "left", zips: ["89134", "89135", "89138", "89144", "89145"] },
    { id: "gv", name: "Green Valley", lat: 36.0350, lng: -115.0820, side: "right", zips: ["89012", "89014", "89052"] },
    { id: "par", name: "Paradise", lat: 36.0972, lng: -115.1467, side: "right", zips: ["89109", "89119", "89120", "89121", "89169"] },
    { id: "sv", name: "Spring Valley", lat: 36.1080, lng: -115.2450, side: "left", zips: ["89103", "89113", "89117", "89118", "89146", "89147"] },
    { id: "ch", name: "Centennial Hills", lat: 36.2750, lng: -115.2700, side: "left", zips: ["89129", "89130", "89131", "89143", "89149", "89166"] }
  ];

  var aliases = {
    "las vegas": "lv",
    vegas: "lv",
    "north las vegas": "nlv",
    "n las vegas": "nlv",
    nlv: "nlv",
    henderson: "hen",
    summerlin: "sum",
    "green valley": "gv",
    paradise: "par",
    "spring valley": "sv",
    "centennial hills": "ch",
    centennial: "ch"
  };

  var map = null;
  var markers = {};
  var bounds = null;
  var activeCity = "Las Vegas";

  function serve(cityName) {
    return spanish
      ? "Sí — atendemos " + cityName + "."
      : "Yes — we serve " + cityName + "!";
  }

  function serveSub() {
    return spanish ? "Servicio de aire y calefacción 24/7" : "24/7 AC & Heating Service";
  }

  function apptLabel() {
    return spanish ? "Solicitar una cita" : "Request an Appointment";
  }

  function callLabel() {
    return spanish ? "Llamar (702) 930-3907" : "Call (702) 930-3907";
  }

  function unknown() {
    return spanish
      ? "No pudimos coincidir esa ciudad o código postal. Llame al (702) 930-3907 para confirmar el servicio."
      : "We could not match that city or ZIP. Call (702) 930-3907 and we can confirm service.";
  }

  function popupHtml(cityName) {
    return '<div class="city-pop">' +
      "<strong>" + serve(cityName) + "</strong>" +
      "<span>" + serveSub() + "</span>" +
      '<button type="button" data-appt-city="' + cityName + '">' + apptLabel() + "</button>" +
      '<a href="tel:+17029303907">' + callLabel() + "</a>" +
      "</div>";
  }

  function setCityUi(cityName) {
    activeCity = cityName;
    if (status) status.textContent = serve(cityName) + " " + serveSub();
    if (apptBtn) apptBtn.setAttribute("data-city-name", cityName);
  }

  function markPills(id) {
    root.querySelectorAll("[data-city]").forEach(function (btn) {
      var on = btn.getAttribute("data-city") === id;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Object.keys(markers).forEach(function (key) {
      var el = markers[key].getElement();
      if (el) el.classList.toggle("is-on", key === id);
    });
  }

  function openAppointment(cityName) {
    document.dispatchEvent(new CustomEvent("ba-appointment", { detail: { city: cityName || activeCity } }));
  }

  function choose(id, fly) {
    var city = cities.filter(function (item) { return item.id === id; })[0];
    if (!city) return;
    markPills(id);
    setCityUi(city.name);
    if (map && fly) map.panTo([city.lat, city.lng], { animate: true, duration: 0.45 });
    if (markers[id]) {
      markers[id].setPopupContent(popupHtml(city.name));
      markers[id].openPopup();
    }
  }

  function resetMap() {
    markPills("lv");
    setCityUi("Las Vegas");
    if (map) map.closePopup();
    if (map && bounds) map.fitBounds(bounds, { padding: [36, 36], maxZoom: 11 });
  }

  function findCity(raw) {
    var text = (raw || "").trim().toLowerCase().replace(/[.,]/g, "");
    if (!text) return null;
    var zip = text.match(/\b(8\d{4})\b/);
    if (zip) {
      var code = zip[1];
      for (var i = 0; i < cities.length; i++) {
        if (cities[i].zips.indexOf(code) !== -1) return cities[i];
      }
      return null;
    }
    if (aliases[text]) {
      return cities.filter(function (item) { return item.id === aliases[text]; })[0];
    }
    for (var j = 0; j < cities.length; j++) {
      if (cities[j].name.toLowerCase() === text) return cities[j];
    }
    return null;
  }

  function check() {
    var city = findCity(input ? input.value : "");
    if (!city) {
      if (status) status.textContent = unknown();
      return;
    }
    choose(city.id, true);
  }

  function pinIcon(city) {
    return L.divIcon({
      className: "lv-pin pin-" + city.side,
      html: "<span></span><b>" + city.name + "</b>",
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });
  }

  function hqIcon() {
    return L.divIcon({
      className: "hq-pin",
      html: '<span class="hq-ring"></span><img src="' + mascot + '" alt="">',
      iconSize: [54, 68],
      iconAnchor: [27, 62]
    });
  }

  function start() {
    if (!window.L || map) return;
    var el = root.querySelector("[data-leaflet]");
    if (!el) return;
    map = L.map(el, { scrollWheelZoom: false, zoomControl: true }).setView(hq, 11);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    var poly = L.polygon(valley, {
      color: "#3ba1f3",
      weight: 3,
      dashArray: "8 8",
      fillColor: "#54b6ff",
      fillOpacity: 0.12
    }).addTo(map);
    bounds = poly.getBounds();
    cities.forEach(function (city) {
      var marker = L.marker([city.lat, city.lng], { icon: pinIcon(city), title: city.name }).addTo(map);
      marker.bindPopup(popupHtml(city.name), { minWidth: 220, className: "city-popup" });
      marker.on("click", function () { choose(city.id, false); });
      markers[city.id] = marker;
    });
    L.marker(hq, { icon: hqIcon(), title: spanish ? "Sede" : "Headquarters", zIndexOffset: 600 })
      .addTo(map)
      .bindPopup(spanish ? "Sede en Las Vegas" : "Las Vegas headquarters");
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 11 });
    setTimeout(function () { map.invalidateSize(); }, 200);
  }

  root.querySelectorAll("[data-city]").forEach(function (btn) {
    btn.addEventListener("click", function () { choose(btn.getAttribute("data-city"), true); });
  });
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      check();
    });
  }
  if (reset) reset.addEventListener("click", resetMap);
  if (apptBtn) {
    apptBtn.addEventListener("click", function () {
      openAppointment(apptBtn.getAttribute("data-city-name") || activeCity);
    });
  }
  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-appt-city]");
    if (!btn) return;
    event.preventDefault();
    openAppointment(btn.getAttribute("data-appt-city"));
  });

  if (window.L) start();
  else {
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (window.L) {
        clearInterval(timer);
        start();
      } else if (tries > 80) {
        clearInterval(timer);
      }
    }, 50);
  }
})();
