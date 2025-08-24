import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Bed, Bath, Square, Phone, Download, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  images?: string[];
  bedrooms: number;
  bathrooms: number;
  area: string;
  type: string;
  featured?: boolean;
}

const defaultGallery = [
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-24%20at%2010.35.17%20AM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.34.05%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.34.04%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.34.04%20PM%20(2).jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.34.04%20PM%20(1).jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.34.03%20PM%20(1).jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.34.00%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.33.53%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.33.52%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.33.47%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.33.44%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.30.16%20PM.jpeg",
  "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.30.11%20PM.jpeg",
];

const PropertyCard = ({ id, title, price, location, image, images, bedrooms, bathrooms, area, type }: PropertyCardProps) => {
  const gallery = images && images.length ? images : [image, ...defaultGallery];
  const [index, setIndex] = React.useState<number>(0);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const resumeRef = React.useRef<number | null>(null);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex(i => (i - 1 + gallery.length) % gallery.length);
    // pause autoplay briefly after manual interaction
    setIsPaused(true);
    if (resumeRef.current) window.clearTimeout(resumeRef.current);
    resumeRef.current = window.setTimeout(() => setIsPaused(false), 4000);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex(i => (i + 1) % gallery.length);
    setIsPaused(true);
    if (resumeRef.current) window.clearTimeout(resumeRef.current);
    resumeRef.current = window.setTimeout(() => setIsPaused(false), 4000);
  };

  // autoplay
  React.useEffect(() => {
    if (isPaused || gallery.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex(i => (i + 1) % gallery.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [isPaused, gallery.length]);

  React.useEffect(() => {
    return () => {
      if (resumeRef.current) window.clearTimeout(resumeRef.current);
    };
  }, []);
  // Set requested title
  const displayTitle = "G.H.I city";
  const displayLocation = "GHI CITY -2   NEAR DPS SCHOOL  KUNDOL FATEHABAD ROAD AGRA";

  return (
    <Card className="rounded-xl shadow-lg border bg-white">
      <div className="relative">
        {/* Carousel image */}
        <div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} className="w-full h-36 md:h-36 overflow-hidden rounded-t-xl relative bg-gray-100">
          <img src={gallery[index]} alt={`${displayTitle} ${index+1}`} className="w-full h-36 md:h-36 object-cover" />
          {/* Nav arrows */}
          {gallery.length > 1 && (
            <>
              <button onClick={prev} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow">
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
        {/* Thumbnails */}
        {gallery.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 p-3">
            {gallery.map((src, i) => (
              <button key={i} onClick={() => setIndex(i)} className={`w-12 h-8 md:w-12 md:h-8 overflow-hidden rounded-md ${i === index ? 'ring-2 ring-accent' : ''}`}>
                <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl md:text-2xl font-bold mb-1">{displayTitle}</h3>
        <div className="flex items-center text-muted-foreground mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{displayLocation}</span>
        </div>
        <hr className="my-4" />
        <div className="text-2xl font-bold mb-2">
          <span className="text-black">{price}</span> <span className="text-yellow-500 font-semibold">Onwards</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <a href={`/properties/${id}?images=${encodeURIComponent(JSON.stringify(gallery))}`} className="w-full">
            <Button
              variant="outline"
              className="w-full font-bold text-lg border border-gray-300 text-gray-800 bg-white hover:bg-gray-50 transition duration-200"
            >
              View Details
            </Button>
          </a>
          <div className="flex gap-2">
            <a href="tel:9917257043" className="flex-1">
              <Button variant="default" className="w-full flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />Call
              </Button>
            </a>
            <a href="https://wa.me/919917257043" target="_blank" rel="noopener noreferrer" className="flex-1">
              <Button variant="default" className="w-full flex items-center justify-center gap-2 bg-green-500 text-white hover:bg-green-600">
                <MessageCircle className="w-4 h-4" />WhatsApp
              </Button>
            </a>
          </div>
        </div>
        <Button variant="ghost" className="w-full flex items-center justify-center gap-2"><Download className="w-4 h-4" />Download Brochure</Button>
      </CardContent>
    </Card>
  );
};
 
export default PropertyCard;