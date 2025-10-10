import { useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { ArrowDown } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPackages = () => {
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background with parallax */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 parallax"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: "translateY(0)",
        }}
      />
      
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <div className="space-y-6 animate-fade-in">
          {/* Logo/Badge */}
          <div className="inline-block px-4 py-2 glass rounded-full">
            <span className="text-sm font-inter text-muted-foreground">Premium Creative Services</span>
          </div>
          
          {/* Main heading with gradient and shimmer */}
          <h1 className="text-5xl md:text-6xl font-bold font-poppins gradient-text animate-shimmer" style={{ backgroundSize: "200% auto" }}>
            Arjun Divraniya
            <br />
            <span className="text-4xl md:text-5xl">Edits</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground font-inter max-w-md mx-auto opacity-90">
            Transparent. Flexible. Professional.
          </p>
          
          {/* CTA Button */}
          <Button
            onClick={scrollToPackages}
            size="lg"
            className="mt-8 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white font-poppins font-semibold px-8 py-6 text-lg rounded-2xl animate-glow-pulse"
          >
            View Packages
            <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />
          </Button>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
