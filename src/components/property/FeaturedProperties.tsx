import { Button } from "@/components/ui/button";
import PropertyCard from "./PropertyCard";
import RoyalCityCard from "./RoyalCityCard";
import { useState } from "react";

// Property data organized by categories
const propertyCategories = {
  plots: [
    {
      id: "7",
      title: "Premium Plots",
      price: "Contact for Price",
      location: "Strategic Location, Agra",
      image: "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.41%20AM.jpeg",
      images: [
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.41%20AM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.42%20AM%20(1).jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.42%20AM%20(2).jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.42%20AM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.44%20AM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.45%20AM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.46%20AM%20(1).jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.46%20AM%20(2).jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.46%20AM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-plots/main/WhatsApp%20Image%202025-08-26%20at%207.31.47%20AM.jpeg"
      ],
      bedrooms: 0,
      bathrooms: 0,
      area: "2,500 sq ft",
      type: "Plot",
      featured: true,
      description: "Premium residential plots with excellent connectivity and modern infrastructure. Features wide roads, green spaces, and planned development with all essential amenities. Perfect for investors and families looking for a well-organized community with future growth potential."
    }
  ],
  apartments: [
    {
      id: "1",
      title: "G.H.I City",
      price: "₹23,50,000",
      location: "GHI CITY -2 NEAR DPS SCHOOL KUNDOL FATEHABAD ROAD AGRA",
      image: "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.30.11%20PM.jpeg",
      images: [
        "https://raw.githubusercontent.com/shiven-c1/padam-photos/main/WhatsApp%20Image%202025-08-23%20at%202.30.11%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.33.53%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.33.57%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.00%20PM%20(1).jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.01%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.03%20PM%20(2).jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.04.15%20AM%20(1).jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.04.15%20AM.jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.04.16%20AM.jpeg"
      ],
      bedrooms: 5,
      bathrooms: 4,
      area: "4,200 sq ft",
      type: "Apartment",
      featured: true
    },
    {
      id: "2", 
      title: "Royal City",
      price: "₹11,00,000",
      location: "Near khari Nadi Royal city gwalior highway agra",
      image: "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.00%20PM%20(1).jpeg",
      images: [
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.33.53%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.33.57%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.00%20PM%20(1).jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.01%20PM.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-royal/main/WhatsApp%20Image%202025-08-23%20at%202.34.03%20PM%20(2).jpeg"
      ],
      bedrooms: 3,
      bathrooms: 3,
      area: "2,800 sq ft",
      type: "Apartment",
      featured: true
    }
  ],
  villa: [
    {
      id: "3",
      title: "Luxury Villa 1",
      price: "₹45,00,000",
      location: "Premium Villa Complex, Agra",
      image: "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.05.38%20AM%20(1).jpeg",
      images: [
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.05.38%20AM%20(1).jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.05.38%20AM.jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.05.39%20AM%20(1).jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.05.39%20AM.jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.05.40%20AM.jpeg"
      ],
      bedrooms: 4,
      bathrooms: 4,
      area: "3,500 sq ft",
      type: "Villa",
      featured: true,
      description: "Experience luxury living with modern amenities, spacious rooms, and premium finishes. This villa features an open-concept design with high ceilings, large windows for natural light, and a private garden. Perfect for families seeking comfort and elegance."
    },
    {
      id: "4",
      title: "Modern Villa 2",
      price: "₹52,00,000",
      location: "Exclusive Villa Community, Agra",
      image: "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/443731c2-e5e5-4b3e-a212-9ae14ace0dc9.jpeg",
      images: [
        "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/443731c2-e5e5-4b3e-a212-9ae14ace0dc9.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/593679828.jpg"
      ],
      bedrooms: 5,
      bathrooms: 5,
      area: "4,200 sq ft",
      type: "Villa",
      featured: true,
      description: "Contemporary villa with cutting-edge design and smart home features. Boasts a gourmet kitchen, home theater, wine cellar, and infinity pool. The property includes a 2-car garage, security system, and landscaped gardens for ultimate privacy and comfort."
    }
  ],
  farmhouse: [
    {
      id: "5",
      title: "Country Farmhouse 1",
      price: "₹75,00,000",
      location: "Rural Retreat, Agra Outskirts",
      image: "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.07.43%20AM.jpeg",
      images: [
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.07.43%20AM.jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.07.42%20AM.jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.07.42%20AM%20(2).jpeg",
        "https://github.com/shiven-c1/villa/raw/main/WhatsApp%20Image%202025-08-26%20at%209.07.42%20AM%20(1).jpeg"
      ],
      bedrooms: 6,
      bathrooms: 4,
      area: "8,000 sq ft",
      type: "Farmhouse",
      featured: true,
      description: "Escape to this charming farmhouse surrounded by nature. Features rustic architecture with modern comforts, including a large kitchen, multiple living areas, and outdoor entertainment spaces. Perfect for weekend getaways or permanent residence with plenty of land for farming or recreation."
    },
    {
      id: "6",
      title: "Elegant Farmhouse 2",
      price: "₹85,00,000",
      location: "Scenic Farmland, Agra",
      image: "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/Future-of-Farmhouses-in-Delhi.jpeg",
      images: [
        "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/Future-of-Farmhouses-in-Delhi.jpeg",
        "https://raw.githubusercontent.com/shiven-c1/padam-villa/main/Goa-property.jpg"
      ],
      bedrooms: 7,
      bathrooms: 5,
      area: "10,000 sq ft",
      type: "Farmhouse",
      featured: true,
      description: "Luxurious farmhouse with panoramic views and extensive grounds. Features include a grand entrance, multiple master suites, commercial kitchen, and entertainment pavilion. The property includes orchards, vegetable gardens, and space for livestock. Ideal for those seeking a self-sufficient lifestyle."
    }
  ]
};

const FeaturedProperties = () => {
  const [activeCategory, setActiveCategory] = useState('plots');

  const categories = [
    { key: 'plots', label: 'Plots' },
    { key: 'apartments', label: 'Apartments' },
    { key: 'villa', label: 'Villa' },
    { key: 'farmhouse', label: 'Farmhouse' }
  ];

  const renderPropertyCard = (property: any, index: number) => {
    if (property.id === "1") {
      return (
        <div key={property.id} className="animate-slideInUp property-card-center mb-0" style={{ animationDelay: `${index * 0.2}s` }}>
          <PropertyCard {...property} />
        </div>
      );
    } else if (property.id === "2") {
      return (
        <div key={property.id} className="animate-slideInUp property-card-center mb-0" style={{ animationDelay: `${index * 0.2}s` }}>
          <RoyalCityCard {...property} />
        </div>
      );
    } else {
      return (
        <div key={property.id} className="animate-slideInUp property-card-center mb-0" style={{ animationDelay: `${index * 0.2}s` }}>
          <PropertyCard {...property} />
        </div>
      );
    }
  };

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

        {/* Category Tabs - Updated for mobile single line */}
        <div className="flex flex-nowrap overflow-x-auto justify-start md:justify-center gap-2 md:gap-4 mb-8 pb-2 md:pb-0">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategory(category.key)}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-semibold transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                activeCategory === category.key
                  ? 'bg-accent text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Property Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-items-center mb-6">
          {propertyCategories[activeCategory as keyof typeof propertyCategories].map((property, index) =>
            renderPropertyCard(property, index)
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;