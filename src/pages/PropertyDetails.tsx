import React from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

// Property data for all properties
const properties = {
  "1": {
    id: "1",
    title: "G.H.I city",
    price: "₹23,50,000",
    location: "GHI CITY -2 NEAR DPS SCHOOL KUNDOL FATEHABAD ROAD AGRA",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-ghi/main/WhatsApp%20Image%202025-08-23%20at%202.30.11%20PM%20(1).jpeg",
    bedrooms: 5,
    bathrooms: 4,
    area: "4,200 sq ft",
    type: "Apartment",
    description: "Make your dream come true with our properties",
    amenities: [
      "✅ APPROVED GATED",
      "✅ SOCIETY PREMIUM PLOTS",
      "✅ WITH LUXURIOUS AMENITIES",
      "✅ 24x7 SECURITY & CCTV SURVEILLANCE",
      "✅ WELL-PLANNED ROADS & STREET LIGHTS",
      "✅ CLUBHOUSE & RECREATION AREA",
      "✅ CHILDREN'S PLAY ZONE & GARDENS",
      "✅ WATER & ELECTRICITY CONNECTIONS",
      "✅ HIGH APPRECIATION VALUE LOCATION",
      "✅ NEARBY SCHOOLS, HOSPITALS & MARKETS"
    ]
  },
  "2": {
    id: "2",
    title: "Royal City",
    price: "₹11,00,000",
    location: "Near khari Nadi Royal city gwalior highway agra",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.33.53%20PM.jpeg",
    bedrooms: 3,
    bathrooms: 3,
    area: "2,800 sq ft",
    type: "Apartment",
    description: "Make your dream come true with our properties",
    amenities: [
      "✅ APPROVED GATED",
      "✅ SOCIETY PREMIUM PLOTS",
      "✅ WITH LUXURIOUS AMENITIES",
      "✅ 24x7 SECURITY & CCTV SURVEILLANCE",
      "✅ WELL-PLANNED ROADS & STREET LIGHTS",
      "✅ CLUBHOUSE & RECREATION AREA",
      "✅ CHILDREN'S PLAY ZONE & GARDENS",
      "✅ WATER & ELECTRICITY CONNECTIONS",
      "✅ HIGH APPRECIATION VALUE LOCATION",
      "✅ NEARBY SCHOOLS, HOSPITALS & MARKETS"
    ]
  },
  "3": {
    id: "3",
    title: "Luxury Villa 1",
    price: "Contact for Price",
    location: "Premium Villa Complex, Agra",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.04%20PM%20(1).jpeg",
    bedrooms: 4,
    bathrooms: 4,
    area: "3,500 sq ft",
    type: "Villa",
    description: "Experience luxury living with modern amenities, spacious rooms, and premium finishes. This villa features an open-concept design with high ceilings, large windows for natural light, and a private garden. Perfect for families seeking comfort and elegance.",
    amenities: [
      "✅ LUXURY VILLA DESIGN",
      "✅ OPEN-CONCEPT LAYOUT",
      "✅ HIGH CEILINGS & LARGE WINDOWS",
      "✅ PRIVATE GARDEN",
      "✅ PREMIUM FINISHES",
      "✅ MODERN AMENITIES",
      "✅ SPACIOUS ROOMS",
      "✅ NATURAL LIGHT",
      "✅ FAMILY-FRIENDLY",
      "✅ ELEGANT LIVING SPACES"
    ]
  },
  "4": {
    id: "4",
    title: "Modern Villa 2",
    price: "Contact for Price",
    location: "Exclusive Villa Community, Agra",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/443731c2-e5e5-4b3e-a212-9ae14ace0dc9.jpeg",
    bedrooms: 5,
    bathrooms: 5,
    area: "4,200 sq ft",
    type: "Villa",
    description: "Contemporary villa with cutting-edge design and smart home features. Boasts a gourmet kitchen, home theater, wine cellar, and infinity pool. The property includes a 2-car garage, security system, and landscaped gardens for ultimate privacy and comfort.",
    amenities: [
      "✅ CONTEMPORARY DESIGN",
      "✅ SMART HOME FEATURES",
      "✅ GOURMET KITCHEN",
      "✅ HOME THEATER",
      "✅ WINE CELLAR",
      "✅ INFINITY POOL",
      "✅ 2-CAR GARAGE",
      "✅ SECURITY SYSTEM",
      "✅ LANDSCAPED GARDENS",
      "✅ ULTIMATE PRIVACY"
    ]
  },
  "5": {
    id: "5",
    title: "Country Farmhouse 1",
    price: "Contact for Price",
    location: "Rural Retreat, Agra Outskirts",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/736eefb4b1fca5c8eee3ab9355e99ade.jpg",
    bedrooms: 6,
    bathrooms: 4,
    area: "8,000 sq ft",
    type: "Farmhouse",
    description: "Escape to this charming farmhouse surrounded by nature. Features rustic architecture with modern comforts, including a large kitchen, multiple living areas, and outdoor entertainment spaces. Perfect for weekend getaways or permanent residence with plenty of land for farming or recreation.",
    amenities: [
      "✅ RUSTIC ARCHITECTURE",
      "✅ MODERN COMFORTS",
      "✅ LARGE KITCHEN",
      "✅ MULTIPLE LIVING AREAS",
      "✅ OUTDOOR ENTERTAINMENT",
      "✅ NATURE SURROUNDINGS",
      "✅ FARMING LAND",
      "✅ RECREATION SPACES",
      "✅ WEEKEND GETAWAY",
      "✅ PERMANENT RESIDENCE"
    ]
  },
  "6": {
    id: "6",
    title: "Elegant Farmhouse 2",
    price: "Contact for Price",
    location: "Scenic Farmland, Agra",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/Future-of-Farmhouses-in-Delhi.jpeg",
    bedrooms: 7,
    bathrooms: 5,
    area: "10,000 sq ft",
    type: "Farmhouse",
    description: "Luxurious farmhouse with panoramic views and extensive grounds. Features include a grand entrance, multiple master suites, commercial kitchen, and entertainment pavilion. The property includes orchards, vegetable gardens, and space for livestock. Ideal for those seeking a self-sufficient lifestyle.",
    amenities: [
      "✅ PANORAMIC VIEWS",
      "✅ EXTENSIVE GROUNDS",
      "✅ GRAND ENTRANCE",
      "✅ MULTIPLE MASTER SUITES",
      "✅ COMMERCIAL KITCHEN",
      "✅ ENTERTAINMENT PAVILION",
      "✅ ORCHARDS & GARDENS",
      "✅ LIVESTOCK SPACE",
      "✅ SELF-SUFFICIENT LIFESTYLE",
      "✅ LUXURIOUS LIVING"
    ]
  },
  "7": {
    id: "7",
    title: "Premium Layout 1",
    price: "Contact for Price",
    location: "Strategic Location, Agra",
    image: "https://raw.githubusercontent.com/shiven-c1/padam-villa/refs/heads/main/mahalaxmi_nagar_41_phase_ii-samruddhi_mahamarg-nagpur-mahalaxmi_infra.avif",
    bedrooms: 0,
    bathrooms: 0,
    area: "2,500 sq ft",
    type: "Layout",
    description: "Premium residential layout with excellent connectivity and modern infrastructure. Features wide roads, green spaces, and planned development with all essential amenities. Perfect for investors and families looking for a well-organized community with future growth potential.",
    amenities: [
      "✅ EXCELLENT CONNECTIVITY",
      "✅ MODERN INFRASTRUCTURE",
      "✅ WIDE ROADS",
      "✅ GREEN SPACES",
      "✅ PLANNED DEVELOPMENT",
      "✅ ESSENTIAL AMENITIES",
      "✅ WELL-ORGANIZED COMMUNITY",
      "✅ FUTURE GROWTH POTENTIAL",
      "✅ INVESTMENT OPPORTUNITY",
      "✅ FAMILY-FRIENDLY ENVIRONMENT"
    ]
  },
  "8": {
    id: "8",
    title: "Exclusive Layout 2",
    price: "Contact for Price",
    location: "Prime Development Zone, Agra",
    image: "https://raw.githubusercontent.com/shiven-c1/layout-padam/refs/heads/main/photo-1750004912093774770-400.webp",
    bedrooms: 0,
    bathrooms: 0,
    area: "3,000 sq ft",
    type: "Layout",
    description: "Exclusive development layout with premium positioning and strategic location. Features gated community concept, 24/7 security, landscaped gardens, and world-class amenities. Ideal for high-end residential development with excellent ROI potential and luxury lifestyle.",
    amenities: [
      "✅ PREMIUM POSITIONING",
      "✅ STRATEGIC LOCATION",
      "✅ GATED COMMUNITY",
      "✅ 24/7 SECURITY",
      "✅ LANDSCAPED GARDENS",
      "✅ WORLD-CLASS AMENITIES",
      "✅ HIGH-END DEVELOPMENT",
      "✅ EXCELLENT ROI POTENTIAL",
      "✅ LUXURY LIFESTYLE",
      "✅ EXCLUSIVE COMMUNITY"
    ]
  }
};

const PropertyDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const property = properties[id || "1"];

  // Get images from query param if present
  let images: string[] = [];
  try {
    const params = new URLSearchParams(location.search);
    const imagesParam = params.get("images");
    if (imagesParam) {
      images = JSON.parse(imagesParam);
    }
  } catch {}

  // Slideshow state
  const [index, setIndex] = React.useState<number>(0);
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const resumeRef = React.useRef<number | null>(null);

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex(i => (i - 1 + images.length) % images.length);
    setIsPaused(true);
    if (resumeRef.current) window.clearTimeout(resumeRef.current);
    resumeRef.current = window.setTimeout(() => setIsPaused(false), 4000);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex(i => (i + 1) % images.length);
    setIsPaused(true);
    if (resumeRef.current) window.clearTimeout(resumeRef.current);
    resumeRef.current = window.setTimeout(() => setIsPaused(false), 4000);
  };

  React.useEffect(() => {
    if (isPaused || images.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex(i => (i + 1) % images.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [isPaused, images.length]);

  React.useEffect(() => {
    return () => {
      if (resumeRef.current) window.clearTimeout(resumeRef.current);
    };
  }, []);

  if (!property) return <div className="container mx-auto p-8">Property not found</div>;

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">{property.title}</h1>
          <Link to="/">
            <Button variant="outline">Back</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Slideshow gallery */}
            {images.length > 0 ? (
              <div className="mb-6">
                <div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} className="w-full h-64 md:h-96 lg:h-[500px] overflow-hidden rounded-xl relative bg-gray-100">
                  <img src={images[index]} alt={`property-img-${index}`} className="w-full h-64 md:h-96 lg:h-[500px] object-cover" />
                  {images.length > 1 && (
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
                {images.length > 1 && (
                  <div className="flex flex-wrap justify-center gap-2 p-3">
                    {images.map((src, i) => (
                      <button key={i} onClick={() => setIndex(i)} className={`w-12 h-8 md:w-12 md:h-8 overflow-hidden rounded-md ${i === index ? 'ring-2 ring-accent' : ''}`}>
                        <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <img src={property.image} alt={property.title} className="w-full h-64 md:h-96 lg:h-[500px] object-cover rounded-lg mb-6" />
            )}
            <div className="mt-6 bg-card p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground">{property.description}</p>
            </div>
          </div>

          <aside className="p-6 bg-muted/20 rounded-lg">
            <div className="mb-4">
              <div className="text-2xl font-bold">{property.price}</div>
              <div className="text-sm text-muted-foreground">{property.location}</div>
            </div>

            <div className="mb-6">
              <h3 className="font-medium">Amenities</h3>
              <ul className="mt-2 space-y-1">
                {property.amenities.map((a) => (
                  <li key={a} className="text-sm text-muted-foreground">{a}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a href="tel:9917257043" className="w-full">
                <Button variant="default" className="w-full flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />Call Now
                </Button>
              </a>
              <a href="https://wa.me/919917257043" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="default" className="w-full flex items-center justify-center gap-2 bg-green-500 text-white hover:bg-green-600">
                  <MessageCircle className="w-4 h-4" />WhatsApp
                </Button>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default PropertyDetails;
