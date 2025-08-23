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
          <div className="flex flex-col items-center justify-center mb-12 animate-slide-up-fade">
            <div className="flex items-center mb-4">
              <Building className="w-14 h-14 text-gold mr-4" />
              <div className="w-px h-16 bg-gold/30 mx-4"></div>
              <Home className="w-12 h-12 text-platinum ml-4" />
            </div>
            <h1 className="font-playfair text-4xl md:text-6xl font-semibold text-white text-center leading-tight mb-2">
              PADAM <span className="text-gold">PROPERTY</span>
            </h1>
            <div className="font-inter text-xl md:text-2xl font-light text-platinum/80 tracking-[0.2em] mb-4">
              PLANNER
            </div>
            <div className="w-24 h-px bg-gold/50"></div>
          </div>

          {/* Tagline */}
          <div className="text-center mb-16 animate-slide-up-fade" style={{animationDelay: '0.2s'}}>
            <p className="font-inter text-lg md:text-xl text-gold/90 font-medium mb-3 tracking-[0.1em]">
              LUXURY • PRECISION • EXCELLENCE
            </p>
            <p className="font-inter text-base md:text-lg text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
              Elite real estate solutions for discerning clients seeking exceptional properties and unparalleled service
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-card animate-slide-up-fade border border-white/20" style={{animationDelay: '0.4s'}}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="relative">
                <MapPin className="absolute left-4 top-4 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="Enter Location" 
                  className="font-inter pl-12 h-14 bg-white/80 border border-border/20 focus:border-gold/30 focus:bg-white transition-all duration-300 rounded-xl"
                />
              </div>
              
              <Select>
                <SelectTrigger className="font-inter h-14 bg-white/80 border border-border/20 focus:border-gold/30 transition-all duration-300 rounded-xl">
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
                <SelectTrigger className="font-inter h-14 bg-white/80 border border-border/20 focus:border-gold/30 transition-all duration-300 rounded-xl">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-500k">$0 - $500k</SelectItem>
                  <SelectItem value="500k-1m">$500k - $1M</SelectItem>
                  <SelectItem value="1m-2m">$1M - $2M</SelectItem>
                  <SelectItem value="2m+">$2M+</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="default" size="lg" className="font-inter w-full h-14 bg-professional hover:bg-professional/90 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-hover">
                <Search className="w-5 h-5 mr-2" />
                SEARCH PROPERTIES
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-12 mt-20 animate-slide-up-fade" style={{animationDelay: '0.6s'}}>
            <div className="text-center">
              <div className="font-playfair text-4xl md:text-5xl font-semibold text-gold mb-3">1,200+</div>
              <div className="font-inter text-sm md:text-base text-white/70 font-light uppercase tracking-wide">Properties Sold</div>
            </div>
            <div className="text-center border-x border-white/20 px-4">
              <div className="font-playfair text-4xl md:text-5xl font-semibold text-gold mb-3">25+</div>
              <div className="font-inter text-sm md:text-base text-white/70 font-light uppercase tracking-wide">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="font-playfair text-4xl md:text-5xl font-semibold text-gold mb-3">99%</div>
              <div className="font-inter text-sm md:text-base text-white/70 font-light uppercase tracking-wide">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;