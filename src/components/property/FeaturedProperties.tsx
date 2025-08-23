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
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Featured Properties
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties that exemplify luxury and comfort
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property, index) => (
            <div 
              key={property.id} 
              className="animate-slideInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PropertyCard {...property} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="group transition-all duration-300 hover:scale-105">
            View All Properties
            <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;