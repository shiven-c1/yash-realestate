import React from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// In a real app we'd fetch by ID. For now reuse the static data.
const properties = {
  "1": {
    id: "1",
    title: "Modern Luxury Villa",
    price: "$2,450,000",
    location: "Beverly Hills, CA",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop",
    bedrooms: 5,
    bathrooms: 4,
    area: "4,200 sq ft",
    type: "Villa",
    description: "An exquisite modern villa with panoramic views, private pool, and bespoke finishes throughout.",
    amenities: ["Private Pool", "Home Theater", "Smart Home System", "3-Car Garage"]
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
          <h1 className="text-3xl font-bold">G.H.I city</h1>
          <Link to="/">
            <Button variant="outline">Back</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Slideshow gallery */}
            {images.length > 0 ? (
              <div className="mb-6">
                <div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} className="w-full h-44 md:h-44 overflow-hidden rounded-xl relative bg-gray-100">
                  <img src={images[index]} alt={`property-img-${index}`} className="w-full h-44 md:h-44 object-cover" />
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
              <img src={property.image} alt={property.title} className="w-full h-96 object-cover rounded-lg mb-6" />
            )}
            <div className="mt-6 bg-card p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground">Make your dream come true with our properties</p>
            </div>
          </div>

          <aside className="p-6 bg-muted/20 rounded-lg">
            <div className="mb-4">
              <div className="text-2xl font-bold">{property.price}</div>
              <div className="text-sm text-muted-foreground">{property.location}</div>
            </div>

            <div className="mb-4">
              <h3 className="font-medium">Details</h3>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>Bedrooms: {property.bedrooms}</li>
                <li>Bathrooms: {property.bathrooms}</li>
                <li>Area: {property.area}</li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium">Amenities</h3>
              <ul className="mt-2 space-y-1">
                {property.amenities.map((a) => (
                  <li key={a} className="text-sm text-muted-foreground">• {a}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default PropertyDetails;
