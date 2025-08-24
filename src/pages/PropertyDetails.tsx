import { useParams, Link } from "react-router-dom";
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
  const property = properties[id || "1"];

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
            <img src={property.image} alt={property.title} className="w-full h-96 object-cover rounded-lg" />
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

            <div className="mb-4">
              <h3 className="font-medium">Details</h3>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                <li>Bedrooms: {property.bedrooms}</li>
                <li>Bathrooms: {property.bathrooms}</li>
                <li>Area: {property.area}</li>
                <li>Type: {property.type}</li>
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
