import { useState, useEffect } from "react";
import { Video, Palette, Layout, Pen, Laptop, Film } from "lucide-react";
import Loader from "@/components/Loader";
import HeroSection from "@/components/HeroSection";
import PackageCard from "@/components/PackageCard";
import PackagePopup from "@/components/PackagePopup";
import TermsAccordion from "@/components/TermsAccordion";
import ContactFooter from "@/components/ContactFooter";

interface Package {
  id: string;
  icon: typeof Video;
  title: string;
  description: string;
  price: string;
  badge?: string;
  details: string[];
  note: string;
}

const Index = () => {
  const [showLoader, setShowLoader] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const videoPackages: Package[] = [
    {
      id: "v1",
      icon: Video,
      title: "Basic Edit",
      description: "For Reels / Shorts / Vlogs",
      price: "₹300 – ₹700",
      details: [
        "Basic cuts & transitions",
        "Sound balance",
        "Perfect for quick social media content",
        "Fast turnaround",
        "1 revision included"
      ],
      note: "Ideal for short-form content and social media posts"
    },
    {
      id: "v2",
      icon: Film,
      title: "Intermediate Edit",
      description: "For YouTube videos",
      price: "₹700 – ₹1,500",
      badge: "Most Popular",
      details: [
        "Color correction",
        "Subtitles & text overlays",
        "B-roll integration",
        "Enhanced audio mixing",
        "2 revisions included"
      ],
      note: "Perfect for YouTube content creators and vlogs"
    },
    {
      id: "v3",
      icon: Laptop,
      title: "Advanced Edit",
      description: "For cinematic or high-end edits",
      price: "₹1,500 – ₹3,000",
      details: [
        "Motion graphics",
        "Sound effects (SFX)",
        "Professional LUTs",
        "Full storytelling approach",
        "3 revisions included"
      ],
      note: "Best for premium content and cinematic productions"
    },
    {
      id: "v4",
      icon: Video,
      title: "Event / Wedding Highlight",
      description: "Creative montage with professional color grading",
      price: "₹3,000 – ₹8,000",
      details: [
        "Professional color grading",
        "Creative montage editing",
        "Emotional storytelling",
        "Music synchronization",
        "Multiple revisions"
      ],
      note: "Capture your special moments beautifully"
    },
    {
      id: "v5",
      icon: Laptop,
      title: "Corporate / Brand Video",
      description: "Clean edit, sound mastering, and logo animation",
      price: "₹5,000 – ₹12,000",
      details: [
        "Clean professional edit",
        "Sound mastering",
        "Logo animation",
        "Brand-aligned visuals",
        "Unlimited revisions"
      ],
      note: "Perfect for businesses and brand promotion"
    }
  ];

  const designPackages: Package[] = [
    {
      id: "d1",
      icon: Palette,
      title: "Thumbnail / Poster",
      description: "Perfect for YouTube, Insta, or event creatives",
      price: "₹150 – ₹400 each",
      details: [
        "Eye-catching designs",
        "Platform-optimized dimensions",
        "High-quality output",
        "Source files included",
        "1 revision included"
      ],
      note: "Pricing per design piece"
    },
    {
      id: "d2",
      icon: Pen,
      title: "Logo Design",
      description: "Includes 2–3 unique concepts & vector delivery",
      price: "₹800 – ₹2,000",
      details: [
        "2-3 unique logo concepts",
        "Vector file delivery (AI/EPS)",
        "Multiple format exports",
        "Unlimited revisions",
        "Commercial usage rights"
      ],
      note: "Perfect for new brands and rebrands"
    },
    {
      id: "d3",
      icon: Layout,
      title: "Social Media Pack",
      description: "5–10 posts with consistent brand style",
      price: "₹1,200 – ₹3,000",
      badge: "Best Value",
      details: [
        "5-10 custom posts",
        "Consistent brand style",
        "All major platforms",
        "Editable templates",
        "2 revisions included"
      ],
      note: "Ideal for maintaining brand consistency across platforms"
    },
    {
      id: "d4",
      icon: Palette,
      title: "Banner / Flyer",
      description: "A4 or digital formats, print-ready quality",
      price: "₹500 – ₹1,500",
      details: [
        "Print-ready quality (300 DPI)",
        "A4 or custom dimensions",
        "Digital & print formats",
        "Source files included",
        "2 revisions"
      ],
      note: "Perfect for events, promotions, and marketing"
    },
    {
      id: "d5",
      icon: Laptop,
      title: "UI/UX Layout Mockup",
      description: "Modern mobile or web layout in Figma",
      price: "₹2,000 – ₹5,000",
      details: [
        "Modern UI/UX design",
        "Mobile or web layouts",
        "Figma source files",
        "Interactive prototypes",
        "Multiple revisions"
      ],
      note: "Ideal for app and website design projects"
    }
  ];

  const whatsappLink = "https://wa.me/1234567890?text=Hi%20I%20want%20to%20discuss%20a%20project";

  return (
    <>
      {showLoader && <Loader />}
      
      <div className="min-h-screen bg-background">
        <HeroSection />
        
        {/* Video Editing Packages */}
        <section id="packages" className="py-16 px-6 max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text mb-4">
              Video Editing Packages
            </h2>
            <p className="text-muted-foreground font-inter">
              Transform your footage into captivating stories
            </p>
          </div>
          
          <div className="space-y-4">
            {videoPackages.map((pkg, index) => (
              <PackageCard
                key={pkg.id}
                {...pkg}
                onInfoClick={() => setSelectedPackage(pkg)}
                delay={index * 100}
              />
            ))}
          </div>
        </section>
        
        {/* Graphic Design Packages */}
        <section className="py-16 px-6 max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins gradient-text mb-4">
              Graphic Design Packages
            </h2>
            <p className="text-muted-foreground font-inter">
              Stunning visuals that make your brand stand out
            </p>
          </div>
          
          <div className="space-y-4">
            {designPackages.map((pkg, index) => (
              <PackageCard
                key={pkg.id}
                {...pkg}
                onInfoClick={() => setSelectedPackage(pkg)}
                delay={index * 100}
              />
            ))}
          </div>
        </section>
        
        {/* Terms & Conditions */}
        <TermsAccordion />
        
        {/* Contact & Footer */}
        <ContactFooter />
        
        {/* Package Popup */}
        {selectedPackage && (
          <PackagePopup
            isOpen={!!selectedPackage}
            onClose={() => setSelectedPackage(null)}
            title={selectedPackage.title}
            details={selectedPackage.details}
            note={selectedPackage.note}
            whatsappLink={whatsappLink}
          />
        )}
      </div>
    </>
  );
};

export default Index;
