(function () {
  var band = document.querySelector(".wx");
  if (!band) return;

  var spanish = band.getAttribute("data-lang") === "es";
  var unavailable = band.getAttribute("data-unavailable") || "Forecast unavailable right now";
  var loaded = false;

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

  function q(sel) { return band.querySelector(sel); }

  function paint(forecast) {
    var periods = forecast && forecast.properties && forecast.properties.periods;
    if (!periods || !periods.length) throw new Error("empty");
    var now = periods[0];
    q(".wx-ico").textContent = ico(now.shortForecast);
    q(".wx-temp").textContent = now.temperature + "°" + (now.temperatureUnit || "F");
    q(".wx-desc").textContent = label(now.name) + ": " + forecastText(now.shortForecast);
    var upcoming = periods.filter(function (period) { return period.isDaytime; });
    if (now.isDaytime) upcoming = upcoming.slice(1);
    upcoming = upcoming.slice(0, 3);
    q(".wx-days").innerHTML = upcoming.map(function (period) {
      return '<div class="wx-day"><b>' + shortDay(period.name) + '</b><span aria-hidden="true">' + ico(period.shortForecast) + '</span><em>' + period.temperature + '°</em><span class="sr">' + forecastText(period.shortForecast) + "</span></div>";
    }).join("");
  }

  function fail() {
    q(".wx-ico").textContent = "";
    q(".wx-temp").textContent = "";
    q(".wx-desc").textContent = unavailable;
    q(".wx-days").innerHTML = "";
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
    var key = "bawx:" + band.dataset.lat + "," + band.dataset.lon;
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(key) || "null"); } catch (e) {}
    if (cached && Date.now() - cached.t < 1800000 && cached.f) {
      try { paint(cached.f); return; } catch (e) {}
    }
    getJson("https://api.weather.gov/points/" + band.dataset.lat + "," + band.dataset.lon)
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
