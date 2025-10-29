import { Cloud, CloudRain, CloudSnow, Sun, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

interface WeatherCardProps {
  weather: WeatherData;
}

const getWeatherIcon = (condition: string) => {
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower.includes("rain") || conditionLower.includes("drizzle")) {
    return <CloudRain className="w-20 h-20" />;
  } else if (conditionLower.includes("snow")) {
    return <CloudSnow className="w-20 h-20" />;
  } else if (conditionLower.includes("cloud")) {
    return <Cloud className="w-20 h-20" />;
  } else {
    return <Sun className="w-20 h-20" />;
  }
};

export const WeatherCard = ({ weather }: WeatherCardProps) => {
  return (
    <Card className="w-full max-w-md p-8 bg-glass-bg backdrop-blur-glass border-glass-border shadow-2xl animate-fade-in">
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-foreground">
            {weather.city}
          </h2>
          <p className="text-muted-foreground text-lg">{weather.country}</p>
        </div>

        <div className="flex items-center justify-center py-6">
          <div className="text-primary">
            {getWeatherIcon(weather.condition)}
          </div>
        </div>

        <div className="text-center space-y-2">
          <div className="text-6xl font-bold text-foreground">
            {Math.round(weather.temperature)}°C
          </div>
          <p className="text-xl text-muted-foreground capitalize">
            {weather.condition}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-glass-border">
          <div className="text-center space-y-1">
            <p className="text-sm text-muted-foreground">Humidity</p>
            <p className="text-2xl font-semibold text-foreground">
              {weather.humidity}%
            </p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <Wind className="w-4 h-4" />
              Wind Speed
            </p>
            <p className="text-2xl font-semibold text-foreground">
              {weather.windSpeed} m/s
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};
