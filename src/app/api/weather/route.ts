export async function GET(request: Request) {
try {
const { searchParams } = new URL(request.url);

const latitude = searchParams.get("latitude");
const longitude = searchParams.get("longitude");

if (!latitude || !longitude) {
  return Response.json(
    {
      error: "Latitude and longitude are required.",
    },
    { status: 400 }
  );
}

const lat = Number(latitude);
const lon = Number(longitude);

if (
  !Number.isFinite(lat) ||
  !Number.isFinite(lon) ||
  lat < -90 ||
  lat > 90 ||
  lon < -180 ||
  lon > 180
) {
  return Response.json(
    {
      error: "Invalid latitude or longitude.",
    },
    { status: 400 }
  );
}

const weatherUrl = new URL(
  "https://api.open-meteo.com/v1/forecast"
);

weatherUrl.searchParams.set("latitude", String(lat));
weatherUrl.searchParams.set("longitude", String(lon));

weatherUrl.searchParams.set(
  "current",
  [
    "temperature_2m",
    "relative_humidity_2m",
    "precipitation",
    "weather_code",
    "wind_speed_10m",
  ].join(",")
);

weatherUrl.searchParams.set(
  "hourly",
  [
    "temperature_2m",
    "relative_humidity_2m",
    "precipitation_probability",
    "precipitation",
    "wind_speed_10m",
    "soil_moisture_0_to_1cm",
    "soil_moisture_1_to_3cm",
    "et0_fao_evapotranspiration",
  ].join(",")
);

weatherUrl.searchParams.set(
  "daily",
  [
    "temperature_2m_max",
    "temperature_2m_min",
    "precipitation_sum",
    "precipitation_probability_max",
    "wind_speed_10m_max",
    "weather_code",
    "et0_fao_evapotranspiration",
  ].join(",")
);

weatherUrl.searchParams.set("timezone", "auto");
weatherUrl.searchParams.set("forecast_days", "3");

const response = await fetch(weatherUrl.toString(), {
  headers: {
    Accept: "application/json",
  },
  cache: "no-store",
});

if (!response.ok) {
  throw new Error(
    `Weather service returned ${response.status}`
  );
}

const weather = await response.json();

return Response.json({
  success: true,
  weather,
});
} catch (error) {
console.error("Weather API error:", error);
return Response.json(
  {
    error: "Unable to retrieve weather information right now.",
  },
  { status: 500 }
);
}
}
