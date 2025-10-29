import { Loader2 } from "lucide-react";

export const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center gap-4 animate-fade-in">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="text-lg text-foreground">Loading weather data...</p>
    </div>
  );
};
