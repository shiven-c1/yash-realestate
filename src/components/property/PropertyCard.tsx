import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Bed, Bath, Square, Phone, Download, MessageCircle } from "lucide-react";

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  type: string;
  featured?: boolean;
}

const PropertyCard = ({ id, title, price, location, image, bedrooms, bathrooms, area, type }: PropertyCardProps) => {
  return (
    <Card className="rounded-xl shadow-lg border bg-white">
      <div className="relative">
        {/* Property Type Badge */}
        <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black text-white text-xs font-semibold">{type}</span>
        {/* Image */}
        <img src={image} alt={title} className="w-full h-64 object-cover rounded-t-xl" />
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold mb-1">{title}</h3>
        <div className="flex items-center text-muted-foreground mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center gap-4 mb-2">
          <div className="flex items-center text-sm"><Bed className="w-4 h-4 mr-1" />{bedrooms} BHK</div>
          <div className="flex items-center text-sm"><Square className="w-4 h-4 mr-1" />{area}</div>
        </div>
        <hr className="my-4" />
        <div className="text-2xl font-bold mb-2">
          <span className="text-black">{price}</span> <span className="text-yellow-500 font-semibold">Onwards</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <a href={`/properties/${id}`} className="w-full">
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