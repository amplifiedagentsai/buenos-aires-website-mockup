(function () {
  var card = document.querySelector(".wx-card");
  var band = document.querySelector(".wx");
  var root = card || band;
  if (!root) return;

  var spanish = root.getAttribute("data-lang") === "es";
  var unavailable = root.getAttribute("data-unavailable") || "Forecast unavailable right now";
  var loaded = false;
  var isCard = !!card;

  var days = {
    Today: "Hoy", Tonight: "Esta noche", Overnight: "Esta noche",
    Monday: "Lunes", "Monday Night": "Lunes en la noche",
    Tuesday: "Martes", "Tuesday Night": "Martes en la noche",
    Wednesday: "Miércoles", "Wednesday Night": "Miércoles en la noche",
    Thursday: "Jueves", "Thursday Night": "Jueves en la noche",
    Friday: "Viernes", "Friday Night": "Viernes en la noche",
    Saturday: "Sábado", "Saturday Night": "Sábado en la noche",
    Sunday: "Domingo", "Sunday Night": "Domingo en la noche",
    "Christmas Day": "Navidad", "Christmas Night": "Noche de Navidad",
    "New Year's Day": "Año Nuevo", "New Year's Eve": "Víspera de Año Nuevo"
  };

  var phrases = [
    ["Mostly Clear", "Mayormente despejado"],
    ["Mostly Sunny", "Mayormente soleado"],
    ["Partly Sunny", "Parcialmente soleado"],
    ["Partly Cloudy", "Parcialmente nublado"],
    ["Mostly Cloudy", "Mayormente nublado"],
    ["Sunny", "Soleado"],
    ["Clear", "Despejado"],
    ["Cloudy", "Nublado"],
    ["Overcast", "Cubierto"],
    ["Patchy Fog", "Niebla en zonas"],
    ["Fog", "Niebla"],
    ["Haze", "Bruma"],
    ["Slight Chance Rain Showers", "Posibilidad ligera de chubascos"],
    ["Chance Rain Showers", "Posibilidad de chubascos"],
    ["Rain Showers", "Chubascos"],
    ["Showers And Thunderstorms", "Chubascos y tormentas"],
    ["Thunderstorm", "Tormenta"],
    ["Rain", "Lluvia"],
    ["Drizzle", "Llovizna"],
    ["Snow", "Nieve"],
    ["Windy", "Ventoso"],
    ["Breezy", "Brisa"]
  ];

  function label(text) {
    if (!spanish || !text) return text || "";
    return days[text] || text;
  }

  function forecastText(text) {
    if (!spanish || !text) return text || "";
    var out = text;
    phrases.forEach(function (pair) {
      out = out.replace(pair[0], pair[1]);
    });
    return out;
  }

  function shortDay(name) {
    if (name === "Christmas Day") return spanish ? "Nav" : "Xmas";
    if (name === "Today") return spanish ? "Hoy" : "Today";
    var translated = label(name);
    return spanish ? translated.slice(0, 3) : name.slice(0, 3);
  }

  function ico(text) {
    var t = (text || "").toLowerCase();
    if (/thunder/.test(t)) return "⛈️";
    if (/snow|flurr|sleet|wintry/.test(t)) return "🌨️";
    if (/rain|shower|drizzle/.test(t)) return "🌧️";
    if (/fog|haze|smoke/.test(t)) return "🌫️";
    if (/partly|mostly sunny|mostly clear/.test(t)) return "⛅";
    if (/cloud|overcast/.test(t)) return "☁️";
    if (/sunny|clear/.test(t)) return "☀️";
    return "🌡️";
  }

  function q(sel) { return root.querySelector(sel); }

  function noteFor(temp) {
    if (spanish) {
      if (temp >= 95) return "El calor del desierto en Las Vegas sube la carga del aire acondicionado. Revise el filtro y llame si la casa no enfría.";
      if (temp <= 45) return "Las noches frías del desierto piden calefacción estable. Si el horno no calienta, llame antes de abrir el equipo.";
      return "Con este clima, un filtro limpio y un termostato estable ayudan. Si el aire o la calefacción fallan, llame.";
    }
    if (temp >= 95) return "Las Vegas desert heat puts a heavy load on the AC. Check the filter, and call if the house is not cooling.";
    if (temp <= 45) return "Cold desert nights ask more of the heat. If the furnace is not warming the house, call before opening the equipment.";
    return "In this weather, a clean filter and a steady thermostat help. Call if the AC or heat is not keeping up.";
  }

  function dayBoxes(periods, now) {
    var boxes = [];
    boxes.push({
      name: spanish ? "HOY" : "TODAY",
      temp: now.temperature,
      forecast: now.shortForecast
    });
    var upcoming = periods.filter(function (period) { return period.isDaytime; });
    if (now.isDaytime) upcoming = upcoming.slice(1);
    if (upcoming[0]) boxes.push({ name: spanish ? "MAÑANA" : "TMRW", temp: upcoming[0].temperature, forecast: upcoming[0].shortForecast });
    if (upcoming[1]) boxes.push({ name: spanish ? "DÍA 3" : "DAY 3", temp: upcoming[1].temperature, forecast: upcoming[1].shortForecast });
    return boxes;
  }

  function paint(forecast) {
    var periods = forecast && forecast.properties && forecast.properties.periods;
    if (!periods || !periods.length) throw new Error("empty");
    var now = periods[0];
    q(".wx-ico").textContent = ico(now.shortForecast);
    q(".wx-temp").textContent = now.temperature + "°" + (isCard ? "" : (now.temperatureUnit || "F"));
    if (isCard) {
      q(".wx-desc").textContent = forecastText(now.shortForecast);
      var note = q("[data-wx-note]");
      if (note) note.textContent = noteFor(now.temperature);
      q(".wx-days").innerHTML = dayBoxes(periods, now).map(function (box) {
        return '<div class="wx-day"><b>' + box.name + '</b><span aria-hidden="true">' + ico(box.forecast) + '</span><em>' + box.temp + '°</em><span class="sr">' + forecastText(box.forecast) + "</span></div>";
      }).join("");
      return;
    }
    q(".wx-desc").textContent = label(now.name) + ": " + forecastText(now.shortForecast);
    var upcoming = periods.filter(function (period) { return period.isDaytime; });
    if (now.isDaytime) upcoming = upcoming.slice(1);
    upcoming = upcoming.slice(0, 3);
    q(".wx-days").innerHTML = upcoming.map(function (period) {
      return '<div class="wx-day"><b>' + shortDay(period.name) + '</b><span aria-hidden="true">' + ico(period.shortForecast) + '</span><em>' + period.temperature + '°</em><span class="sr">' + forecastText(period.shortForecast) + "</span></div>";
    }).join("");
  }

  function fail() {
    if (q(".wx-ico")) q(".wx-ico").textContent = isCard ? "🌡️" : "";
    if (q(".wx-temp")) q(".wx-temp").textContent = isCard ? "—" : "";
    if (q(".wx-desc")) q(".wx-desc").textContent = unavailable;
    if (q(".wx-days") && !isCard) q(".wx-days").innerHTML = "";
  }

  function getJson(url) {
    return fetch(url, { headers: { Accept: "application/geo+json" } }).then(function (response) {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    });
  }

  function load() {
    if (loaded) return;
    loaded = true;
    var key = "bawx:" + root.dataset.lat + "," + root.dataset.lon;
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(key) || "null"); } catch (e) {}
    if (cached && Date.now() - cached.t < 1800000 && cached.f) {
      try { paint(cached.f); return; } catch (e) {}
    }
    getJson("https://api.weather.gov/points/" + root.dataset.lat + "," + root.dataset.lon)
      .then(function (point) { return getJson(point.properties.forecast); })
      .then(function (forecast) {
        paint(forecast);
        try {
          sessionStorage.setItem(key, JSON.stringify({
            t: Date.now(),
            f: { properties: { periods: forecast.properties.periods.slice(0, 8) } }
          }));
        } catch (e) {}
      })
      .catch(fail);
  }

  load();
})();
