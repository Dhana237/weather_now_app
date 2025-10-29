import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-glass-bg backdrop-blur-glass border border-glass-border rounded-lg max-w-md animate-fade-in">
      <AlertCircle className="h-12 w-12 text-destructive" />
      <p className="text-center text-foreground">{message}</p>
    </div>
  );
};
