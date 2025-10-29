import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch: (city: string) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md animate-slide-up">
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 bg-glass-bg backdrop-blur-glass border-glass-border text-foreground placeholder:text-muted-foreground"
        />
        <Button type="submit" size="icon" className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Search className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
};
