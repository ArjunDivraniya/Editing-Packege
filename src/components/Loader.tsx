import { Film } from "lucide-react";
import { useEffect, useState } from "react";

const Loader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background animate-fade-in">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 animate-glow-pulse rounded-full" />
          <Film className="w-16 h-16 text-primary animate-spin" style={{ animationDuration: "2s" }} />
        </div>
        <p className="text-muted-foreground font-inter text-sm animate-pulse">
          Loading your experience...
        </p>
      </div>
    </div>
  );
};

export default Loader;
