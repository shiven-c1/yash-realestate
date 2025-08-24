import { Button } from "@/components/ui/button";
import PropertyCard from "./PropertyCard";

// Temporary property data - in a real app this would come from an API
const featuredProperties = [
  {
    id: "1",
    title: "Modern Luxury Villa",
    price: "$2,450,000",
    location: "Beverly Hills, CA",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop",
    bedrooms: 5,
    bathrooms: 4,
    area: "4,200 sq ft",
    type: "Villa",
    featured: true
  },
  {
    id: "2", 
    title: "Downtown Penthouse",
    price: "$1,850,000",
    location: "Manhattan, NY",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
    bedrooms: 3,
    bathrooms: 3,
    area: "2,800 sq ft",
    type: "Penthouse",
    featured: true
  },
  {
    id: "3",
    title: "Waterfront Mansion",
    price: "$3,200,000",
    location: "Miami Beach, FL",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
    bedrooms: 6,
    bathrooms: 5,
    area: "5,500 sq ft",
    type: "Mansion",
    featured: true
  },
  {
    id: "4",
    title: "Modern Townhouse",
    price: "$875,000",
    location: "Austin, TX",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,100 sq ft",
    type: "Townhouse"
  },
  {
    id: "5",
    title: "Contemporary Condo",
    price: "$650,000",
    location: "Seattle, WA",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,400 sq ft",
    type: "Condo"
  },
  {
    id: "6",
    title: "Historic Estate",
    price: "$4,750,000",
    location: "Charleston, SC",
    image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=600&h=400&fit=crop",
    bedrooms: 7,
    bathrooms: 6,
    area: "6,800 sq ft",
    type: "Estate"
  }
];

const FeaturedProperties = () => {
  return (
    <section id="properties" className="py-8 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Featured Properties
          </h2>
          <p className="text-md text-muted-foreground max-w-2xl mx-auto mb-4">
            Our curated listings are selected for design, location and long-term value.
          </p>
        </div>

        <div className="flex justify-center mb-6">
          <div className="animate-slideInUp property-card-center mb-0" style={{ animationDelay: `0s` }}>
            <PropertyCard {...featuredProperties[0]} />
          </div>
        </div>
      </div>
  </section>
  );
};

export default FeaturedProperties;