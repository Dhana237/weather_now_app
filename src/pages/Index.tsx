import { useEffect, useState } from "react";
import { WeatherCard } from "@/components/WeatherCard";
import { SearchBar } from "@/components/SearchBar";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorMessage } from "@/components/ErrorMessage";
import {
  fetchWeatherByCoords,
  fetchWeatherByCity,
  getWeatherCondition,
  type WeatherData,
} from "@/services/weatherService";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [backgroundClass, setBackgroundClass] = useState("bg-gradient-sunny");
  const { toast } = useToast();

  const updateBackground = (condition: string) => {
    const weatherType = getWeatherCondition(condition);
    const gradientMap: Record<string, string> = {
      sunny: "bg-gradient-sunny",
      clear: "bg-gradient-clear",
      clouds: "bg-gradient-clouds",
      rain: "bg-gradient-rain",
      storm: "bg-gradient-storm",
      snow: "bg-gradient-snow",
      mist: "bg-gradient-mist",
    };
    setBackgroundClass(gradientMap[weatherType] || "bg-gradient-sunny");
  };

  const handleWeatherData = (data: WeatherData) => {
    setWeather(data);
    updateBackground(data.condition);
    setError(null);
    setLoading(false);
  };

  const handleError = (message: string) => {
    setError(message);
    setLoading(false);
    toast({
      title: "Error",
      description: message,
      variant: "destructive",
    });
  };

  useEffect(() => {
    const getUserLocation = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const data = await fetchWeatherByCoords(
                position.coords.latitude,
                position.coords.longitude
              );
              handleWeatherData(data);
            } catch (err) {
              handleError("Failed to fetch weather data. Please try searching manually.");
              setShowSearch(true);
            }
          },
          () => {
            handleError("Location access denied. Please search for a city manually.");
            setShowSearch(true);
            setLoading(false);
          }
        );
      } else {
        handleError("Geolocation is not supported by your browser.");
        setShowSearch(true);
        setLoading(false);
      }
    };

    getUserLocation();
  }, []);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCity(city);
      handleWeatherData(data);
    } catch (err) {
      handleError("City not found. Please try again.");
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-4 transition-all duration-1000 ${backgroundClass}`}
    >
      <div className="w-full max-w-4xl flex flex-col items-center gap-8">
        <div className="text-center space-y-2 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground drop-shadow-lg">
            WeatherNow
          </h1>
          <p className="text-lg text-foreground/80">
            Real-time weather at your fingertips
          </p>
        </div>

        {loading && <LoadingSpinner />}

        {!loading && error && !weather && (
          <div className="space-y-6">
            <ErrorMessage message={error} />
            {showSearch && <SearchBar onSearch={handleSearch} />}
          </div>
        )}

        {!loading && weather && (
          <div className="space-y-6 w-full flex flex-col items-center">
            <WeatherCard weather={weather} />
            <SearchBar onSearch={handleSearch} />
          </div>
        )}

        {!loading && !error && !weather && showSearch && (
          <SearchBar onSearch={handleSearch} />
        )}
      </div>
    </div>
  );
};

export default Index;
