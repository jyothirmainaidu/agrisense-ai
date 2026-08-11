"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type WeatherData = {
latitude: number;
longitude: number;
timezone: string;

current: {
temperature_2m: number;
relative_humidity_2m: number;
precipitation: number;
weather_code: number;
wind_speed_10m: number;
};

hourly?: {
soil_moisture_0_to_1cm: number[];
};

daily: {
time: string[];
temperature_2m_max: number[];
temperature_2m_min: number[];
precipitation_sum: number[];
precipitation_probability_max: number[];
wind_speed_10m_max: number[];
weather_code: number[];
et0_fao_evapotranspiration: number[];
};
};

export default function ClimatePage() {
const [weather, setWeather] = useState<WeatherData | null>(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [locationName, setLocationName] = useState("Your Location");

const getWeatherDescription = (code: number) => {
if (code === 0) return "Clear sky";
if (code <= 3) return "Partly cloudy";
if (code <= 48) return "Foggy";
if (code <= 57) return "Drizzle";
if (code <= 67) return "Rain";
if (code <= 77) return "Snow";
if (code <= 82) return "Rain showers";
if (code <= 86) return "Snow showers";
if (code >= 95) return "Thunderstorm";


return "Variable conditions";


};

const getWeatherIcon = (code: number) => {
if (code === 0) return "☀️";
if (code <= 3) return "🌤️";
if (code <= 48) return "🌫️";
if (code <= 57) return "🌦️";
if (code <= 67) return "🌧️";
if (code <= 77) return "❄️";
if (code <= 82) return "🌦️";
if (code <= 86) return "🌨️";
if (code >= 95) return "⛈️";

return "🌤️";


};

const loadWeather = async (
latitude: number,
longitude: number
) => {
setLoading(true);
setError("");


try {
  const response = await fetch(
  `/api/weather?latitude=${latitude}&longitude=${longitude}`
);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Unable to load weather."
    );
  }

  setWeather(data.weather);

  try {
   const geoResponse = await fetch(
  `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${latitude}&longitude=${longitude}&count=1&language=en&format=json`
);
    if (geoResponse.ok) {
      const geoData = await geoResponse.json();

      if (geoData.results?.[0]) {
        const place = geoData.results[0];

        const readableLocation = [
          place.name,
          place.admin1,
        ]
          .filter(Boolean)
          .join(", ");

        if (readableLocation) {
          setLocationName(readableLocation);
        }
      }
    }
  } catch {
    setLocationName("Your Location");
  }
} catch (weatherError) {
  console.error(weatherError);
  setError(
    "Unable to load weather information right now."
  );
} finally {
  setLoading(false);
}


};

const getUserWeather = () => {
if (!navigator.geolocation) {
setError(
"Location services are not supported by this browser."
);
return;
}


setLoading(true);
setError("");

navigator.geolocation.getCurrentPosition(
  (position) => {
    loadWeather(
      position.coords.latitude,
      position.coords.longitude
    );
  },
  () => {
    setLoading(false);
    setError(
      "Location permission was denied. Allow location access and try again."
    );
  },
  {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 300000,
  }
);


};

useEffect(() => {
getUserWeather();
}, []);

const getWateringAdvice = () => {
if (!weather) {
return {
title: "Weather data unavailable",
message: "Load weather before making an irrigation decision.",
icon: "🌦️",
bg: "bg-gray-50",
text: "text-gray-700",
};
}


const rain =
  weather.daily.precipitation_sum?.[0] ?? 0;

const rainChance =
  weather.daily.precipitation_probability_max?.[0] ?? 0;

const et0 =
  weather.daily.et0_fao_evapotranspiration?.[0] ?? 0;

const soil =
  weather.hourly?.soil_moisture_0_to_1cm?.[0] ?? null;

if (rain >= 3 || rainChance >= 60) {
  return {
    title: "Avoid unnecessary irrigation",
    message: "Rain is likely. Check field soil before watering.",
    icon: "🌧️",
    bg: "bg-blue-50",
    text: "text-blue-700",
  };
}

if (
  soil !== null &&
  soil >= 0.22 &&
  et0 < 6
) {
  return {
    title: "Watering may not be needed",
    message: "Soil moisture appears reasonable. Check the root zone.",
    icon: "💧",
    bg: "bg-green-50",
    text: "text-green-700",
  };
}

if (et0 >= 6 && rainChance < 40) {
  return {
    title: "Check the field for irrigation",
    message: "Water demand is higher. Check root-zone moisture.",
    icon: "💦",
    bg: "bg-orange-50",
    text: "text-orange-700",
  };
}

return {
  title: "Check soil before watering",
  message: "Use root-zone soil moisture to make the final decision.",
  icon: "🌱",
  bg: "bg-green-50",
  text: "text-green-700",
};


};

const advice = getWateringAdvice();

return ( <main className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-900">


  {/* HEADER */}
  <header className="sticky top-0 z-50 border-b bg-white shadow-sm">

    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

      <Link href="/" className="flex items-center gap-3">
        <span className="text-3xl">🌾</span>

        <div>
          <h1 className="font-bold text-green-700">
            AgriSense AI
          </h1>

          <p className="text-xs text-gray-500">
            Smart Agriculture Assistant
          </p>
        </div>
      </Link>

    </div>

    <nav className="border-t bg-white">
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2">

        <Link href="/" className="rounded-lg px-4 py-2 text-sm hover:bg-green-50">
          🏠 Home
        </Link>

        <Link href="/climate" className="rounded-lg bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
          🌦️ Climate
        </Link>

        <Link href="/crop-profile" className="rounded-lg px-4 py-2 text-sm hover:bg-green-50">
          🌾 Crop Profile
        </Link>

        <Link href="/crop-analysis" className="rounded-lg px-4 py-2 text-sm hover:bg-purple-50">
          🔍 Crop Analysis
        </Link>

        <Link href="/advisory" className="rounded-lg px-4 py-2 text-sm hover:bg-orange-50">
          💡 Smart Advisory
        </Link>

        <Link href="/history" className="rounded-lg px-4 py-2 text-sm hover:bg-gray-100">
          📋 History
        </Link>

      </div>
    </nav>

  </header>

  <section className="mx-auto max-w-6xl px-6 py-10">

    {/* TITLE */}
    <div className="text-center">

      <div className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        🌦️ Climate Intelligence
      </div>

      <h2 className="mt-4 text-3xl font-bold">
        Local Farm Weather
      </h2>

      <p className="mt-2 text-gray-500">
        Weather data for better farm decisions.
      </p>

    </div>

    {/* LOCATION */}
    <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border bg-white p-5 shadow-sm sm:flex-row">

      <div>
        <p className="text-sm text-gray-500">
          📍 Current Location
        </p>

        <p className="font-semibold">
          {locationName}
        </p>
      </div>

      <button
        onClick={getUserWeather}
        disabled={loading}
        className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-gray-300"
      >
        {loading
          ? "🔄 Updating..."
          : "📍 Refresh Location"}
      </button>

    </div>

    {error && (
      <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    )}

    {loading && !weather && (
      <div className="mt-8 rounded-2xl bg-blue-50 p-10 text-center">
        <div className="text-4xl">🌦️</div>
        <p className="mt-3 font-semibold text-blue-700">
          Getting local weather...
        </p>
      </div>
    )}

    {weather && (
      <>

        {/* CURRENT WEATHER */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl bg-orange-50 p-6">
            <div className="text-3xl">🌡️</div>
            <p className="mt-3 text-sm text-gray-500">
              Temperature
            </p>
            <p className="text-2xl font-bold text-orange-700">
              {weather.current.temperature_2m}°C
            </p>
          </div>

          <div className="rounded-2xl bg-blue-50 p-6">
            <div className="text-3xl">💧</div>
            <p className="mt-3 text-sm text-gray-500">
              Humidity
            </p>
            <p className="text-2xl font-bold text-blue-700">
              {weather.current.relative_humidity_2m}%
            </p>
          </div>

          <div className="rounded-2xl bg-gray-50 p-6">
            <div className="text-3xl">💨</div>
            <p className="mt-3 text-sm text-gray-500">
              Wind Speed
            </p>
            <p className="text-2xl font-bold">
              {weather.current.wind_speed_10m} km/h
            </p>
          </div>

          <div className="rounded-2xl bg-green-50 p-6">
            <div className="text-3xl">
              {getWeatherIcon(
                weather.current.weather_code
              )}
            </div>

            <p className="mt-3 text-sm text-gray-500">
              Conditions
            </p>

            <p className="font-bold text-green-700">
              {getWeatherDescription(
                weather.current.weather_code
              )}
            </p>
          </div>

        </div>

        {/* FARM DECISION */}
        <section className="mt-10">

          <h3 className="text-2xl font-bold">
            🌾 Farm Decision Support
          </h3>

          <div className={`mt-4 rounded-2xl p-6 ${advice.bg}`}>

            <div className="flex gap-4">

              <div className="text-4xl">
                {advice.icon}
              </div>

              <div>
                <h4 className={`text-lg font-bold ${advice.text}`}>
                  {advice.title}
                </h4>

                <p className="mt-1 text-sm text-gray-700">
                  {advice.message}
                </p>
              </div>

            </div>

          </div>

        </section>

        {/* FARM METRICS */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-gray-500">
              🌧️ Rain Probability
            </p>

            <p className="mt-2 text-2xl font-bold">
              {weather.daily.precipitation_probability_max?.[0] ?? 0}%
            </p>

            <p className="text-xs text-gray-500">
              Rainfall: {weather.daily.precipitation_sum?.[0] ?? 0} mm
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-gray-500">
              🌱 Soil Moisture
            </p>

           <p className="mt-2 text-2xl font-bold">
  {weather.hourly?.soil_moisture_0_to_1cm?.[0] !== undefined
    ? `${(
        weather.hourly.soil_moisture_0_to_1cm[0] * 100
      ).toFixed(1)}%`
    : "Unavailable"}
</p>

            <p className="text-xs text-gray-500">
              Surface estimate
            </p>
          </div>

          <div className="rounded-2xl border bg-white p-6">
            <p className="text-sm text-gray-500">
              ☀️ Water Demand
            </p>

            <p className="mt-2 text-2xl font-bold">
              {weather.daily.et0_fao_evapotranspiration?.[0] ?? 0} mm
            </p>

            <p className="text-xs text-gray-500">
              Reference evapotranspiration
            </p>
          </div>

        </div>

        {/* WEATHER SAFETY */}
        <section className="mt-8 rounded-2xl bg-green-50 p-6">

          <h3 className="font-bold text-green-800">
            🛡️ Weather Safety
          </h3>

          <div className="mt-4 grid gap-4 md:grid-cols-2">

            <div className="rounded-xl bg-white p-4 text-sm">
              <strong>🌬️ Wind:</strong>{" "}
              {weather.current.wind_speed_10m > 25
                ? "High wind. Avoid spraying."
                : "Wind conditions are moderate."}
            </div>

            <div className="rounded-xl bg-white p-4 text-sm">
              <strong>🌧️ Rain:</strong>{" "}
              {(weather.daily.precipitation_probability_max?.[0] ?? 0) >= 60
                ? "Rain likely. Consider postponing irrigation or spraying."
                : "No strong rain signal today."}
            </div>

          </div>

        </section>

        {/* 3 DAY OUTLOOK */}
        <section className="mt-10">

          <h3 className="text-2xl font-bold">
            📅 3-Day Weather Outlook
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-3">

            {weather.daily.time.slice(0, 3).map(
              (date, index) => (
                <div
                  key={date}
                  className="rounded-2xl border bg-white p-6 shadow-sm"
                >

                  <p className="font-semibold text-gray-600">
                   {new Date(
  `${date}T00:00:00`
).toLocaleDateString(
                      undefined,
                      {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      }
                    )}
                  </p>

                  <div className="mt-4 text-4xl">
                    {getWeatherIcon(
                      weather.daily.weather_code[index]
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    {getWeatherDescription(
                      weather.daily.weather_code[index]
                    )}
                  </p>

                  <div className="mt-4 flex justify-between">
                    <span>
                      🌡️ {weather.daily.temperature_2m_min[index]}°C
                    </span>

                    <span>
                      {weather.daily.temperature_2m_max[index]}°C
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-blue-700">
                    🌧️{" "}
                    {weather.daily.precipitation_probability_max[index]}%
                    rain chance
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    💨 Up to{" "}
                    {weather.daily.wind_speed_10m_max[index]} km/h
                  </p>

                </div>
              )
            )}

          </div>

        </section>

      </>
    )}

  </section>

  <footer className="mt-12 border-t bg-white py-6 text-center text-sm text-gray-500">
    © 2026 AgriSense AI — Smart Agriculture Assistant
  </footer>

</main>


);
}
