const WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";
const GEOCODING_API_URL = "https://geocoding-api.open-meteo.com/v1/search";

interface GeocodingResponse {
  results?: Array<{
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }>;
}

interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export const fetchWeatherByCoords = async (
  lat: number,
  lon: number
): Promise<WeatherData> => {
  const weatherResponse = await fetch(
    `${WEATHER_API_URL}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
  );

  if (!weatherResponse.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const weatherData: WeatherResponse = await weatherResponse.json();
  
  // Reverse geocode to get city name
  const geocodingResponse = await fetch(
    `${GEOCODING_API_URL}?latitude=${lat}&longitude=${lon}&count=1`
  );
  
  let cityName = "Unknown Location";
  let countryCode = "";
  
  if (geocodingResponse.ok) {
    const geocodingData: GeocodingResponse = await geocodingResponse.json();
    if (geocodingData.results && geocodingData.results.length > 0) {
      cityName = geocodingData.results[0].name;
      countryCode = geocodingData.results[0].country;
    }
  }

  return transformWeatherData(weatherData, cityName, countryCode);
};

export const fetchWeatherByCity = async (city: string): Promise<WeatherData> => {
  // First, geocode the city name to get coordinates
  const geocodingResponse = await fetch(
    `${GEOCODING_API_URL}?name=${encodeURIComponent(city)}&count=1`
  );

  if (!geocodingResponse.ok) {
    throw new Error("City not found");
  }

  const geocodingData: GeocodingResponse = await geocodingResponse.json();
  
  if (!geocodingData.results || geocodingData.results.length === 0) {
    throw new Error("City not found");
  }

  const location = geocodingData.results[0];
  
  // Then fetch weather for those coordinates
  const weatherResponse = await fetch(
    `${WEATHER_API_URL}?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
  );

  if (!weatherResponse.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const weatherData: WeatherResponse = await weatherResponse.json();
  return transformWeatherData(weatherData, location.name, location.country);
};

const getWeatherDescription = (code: number): string => {
  // WMO Weather interpretation codes
  if (code === 0) return "clear sky";
  if (code === 1) return "mainly clear";
  if (code === 2) return "partly cloudy";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "foggy";
  if (code === 51 || code === 53 || code === 55) return "drizzle";
  if (code === 61 || code === 63 || code === 65) return "rain";
  if (code === 71 || code === 73 || code === 75) return "snow";
  if (code === 80 || code === 81 || code === 82) return "rain showers";
  if (code === 95 || code === 96 || code === 99) return "thunderstorm";
  return "clear";
};

const transformWeatherData = (
  data: WeatherResponse,
  city: string,
  country: string
): WeatherData => {
  return {
    city,
    country,
    temperature: data.current.temperature_2m,
    condition: getWeatherDescription(data.current.weather_code),
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    icon: data.current.weather_code.toString(),
  };
};

export const getWeatherCondition = (condition: string): string => {
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower.includes("rain") || conditionLower.includes("drizzle")) {
    return "rain";
  } else if (conditionLower.includes("thunderstorm")) {
    return "storm";
  } else if (conditionLower.includes("snow")) {
    return "snow";
  } else if (conditionLower.includes("mist") || conditionLower.includes("fog") || conditionLower.includes("haze")) {
    return "mist";
  } else if (conditionLower.includes("cloud")) {
    return "clouds";
  } else if (conditionLower.includes("clear")) {
    return "clear";
  } else {
    return "sunny";
  }
};
