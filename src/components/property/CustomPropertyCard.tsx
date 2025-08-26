import React from "react";

interface CustomPropertyCardProps {
  title: string;
  location: string;
  price: string;
  image?: string;
  description?: string;
}

const CustomPropertyCard: React.FC<CustomPropertyCardProps> = ({
  title,
  location,
  price,
  image = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&fit=crop",
  description = "A unique property with modern amenities and a prime location. Contact us for more details."
}) => {
  return (
    <div className="max-w-sm rounded-xl shadow-xl border bg-white overflow-hidden">
      <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
        <img src={image} alt={title} className="object-cover w-full h-full" />
      </div>
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2 text-accent">{title}</h2>
        <div className="text-sm text-muted-foreground mb-2">{location}</div>
        <div className="text-lg font-semibold text-primary mb-2">{price}</div>
        <p className="text-sm text-gray-700 mb-4">{description}</p>
        <button className="w-full py-2 px-4 bg-accent text-white rounded-lg font-bold hover:bg-accent/80 transition">Contact Now</button>
      </div>
    </div>
  );
};

export default CustomPropertyCard;
