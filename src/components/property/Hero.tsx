import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Search, Home, Building } from "lucide-react";
import heroImage from "@/assets/hero-property.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Luxury Property" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center animate-fadeIn">
        <div className="max-w-4xl mx-auto">
          {/* Logo/Brand */}
          <div className="flex flex-col items-center justify-center mb-8 animate-bounce-in">
            <div className="flex items-center mb-2">
              <Home className="w-16 h-16 text-gold mr-4 animate-pulse-glow" />
              <Building className="w-12 h-12 text-luxury ml-2 animate-float" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white text-center leading-tight">
              PADAM <span className="bg-gradient-premium bg-clip-text text-transparent">PROPERTY</span>
            </h1>
            <div className="text-2xl md:text-3xl font-light text-platinum mt-2 tracking-widest">
              PLANNER
            </div>
          </div>

          {/* Tagline */}
          <div className="text-center mb-12 animate-slide-up-fade" style={{animationDelay: '0.3s'}}>
            <p className="text-2xl md:text-3xl text-gold font-light mb-2 tracking-wide">
              LUXURY • PRESTIGE • EXCELLENCE
            </p>
            <p className="text-lg md:text-xl text-white/80 font-light">
              Your Gateway to the World's Most Exclusive Properties
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative bg-gradient-card backdrop-blur-lg rounded-3xl p-8 shadow-premium animate-slide-up-fade border border-white/10" style={{animationDelay: '0.5s'}}>
            <div className="absolute inset-0 bg-gradient-shine opacity-20 rounded-3xl overflow-hidden">
              <div className="w-full h-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Location" 
                  className="pl-10 bg-background/50 border-0 focus:bg-background transition-all duration-300"
                />
              </div>
              
              <Select>
                <SelectTrigger className="bg-background/50 border-0 focus:bg-background transition-all duration-300">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="bg-background/50 border-0 focus:bg-background transition-all duration-300">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-500k">$0 - $500k</SelectItem>
                  <SelectItem value="500k-1m">$500k - $1M</SelectItem>
                  <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                  <SelectItem value="2m+">$2M+</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="hero" size="lg" className="w-full bg-gradient-premium hover:shadow-glow transform hover:scale-105 transition-all duration-300 animate-pulse-glow">
                <Search className="w-5 h-5 mr-2" />
                DISCOVER LUXURY
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 animate-slideInUp" style={{animationDelay: '0.6s'}}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-white/80">Properties Sold</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">15+</div>
              <div className="text-white/80">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">98%</div>
              <div className="text-white/80">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;