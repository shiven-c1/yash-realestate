
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Search, Home, Building } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-property.jpg";
import logoImage from "@/assets/log.png";

// AnimatedStat component for animated numbers
const AnimatedStat = ({ value, suffix = "", label, duration = 1500 }) => {
  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => {
    let start = 0;
    let end = value;
    let startTime;
    function animate(ts) {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setDisplay(Math.floor(progress * (end - start) + start));
      if (progress < 1) requestAnimationFrame(animate);
      else setDisplay(end);
    }
    requestAnimationFrame(animate);
    return () => {};
  }, [value, duration]);
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{display}{suffix}</div>
      <div className="text-white/80">{label}</div>
    </div>
  );
};

const Hero = () => {
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate('/properties');
  };

  return (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxury Property" 
          className="w-full h-full object-cover md:object-cover object-top md:object-center"
          style={{ minHeight: '100vh', maxHeight: '100vh' }}
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fadeIn">
        <div className="max-w-3xl mx-auto">
          {/* Logo/Brand */}
          <div className="flex flex-col items-center justify-center mb-8 animate-slideInUp">
            <img src={logoImage} alt="Padam Property Planner Logo" className="w-16 h-16 mb-4 rounded-md object-cover" />
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Padam <span className="text-accent">Property Planner</span>
            </h1>
          </div>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-white/95 mb-8 animate-slideInUp" style={{animationDelay: '0.2s'}}>
            Curated premium properties — transparent pricing and personalised service.
          </p>

          {/* Search Bar */}
          <div className="bg-card/95 backdrop-blur-sm rounded-xl p-4 shadow-elegant animate-slideInUp" style={{animationDelay: '0.4s'}}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Select>
                <SelectTrigger className="bg-background/50 border-0 focus:bg-background transition-all duration-300">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-20">0 - 20 LAKHS</SelectItem>
                  <SelectItem value="20-50">20 - 50 LAKHS</SelectItem>
                </SelectContent>
              </Select>
              <Button className="w-full" variant="default" size="lg" onClick={handleSearch}>
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 animate-slideInUp" style={{animationDelay: '0.6s'}}>
            <AnimatedStat value={20} suffix="+" label="Properties Sold" />
            <AnimatedStat value={5} suffix="+" label="Years Experience" />
            <AnimatedStat value={98} suffix="%" label="Client Satisfaction" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;