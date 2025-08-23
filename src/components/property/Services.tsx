import { Card, CardContent } from "@/components/ui/card";
import { Home, Users, TrendingUp, Shield, Key, Calculator } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Property Sales",
    description: "Expert guidance in buying and selling residential and commercial properties with maximum value.",
    color: "text-primary"
  },
  {
    icon: Key,
    title: "Property Rentals",
    description: "Comprehensive rental services including tenant screening, lease management, and maintenance.",
    color: "text-accent"
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description: "Strategic investment consulting to help you build a profitable real estate portfolio.",
    color: "text-success"
  },
  {
    icon: Calculator,
    title: "Property Valuation",
    description: "Accurate property assessments using advanced market analysis and valuation techniques.",
    color: "text-luxury"
  },
  {
    icon: Shield,
    title: "Legal Support",
    description: "Complete legal assistance for property transactions, documentation, and compliance.",
    color: "text-warning"
  },
  {
    icon: Users,
    title: "Client Relations",
    description: "Dedicated account management ensuring personalized service throughout your journey.",
    color: "text-primary"
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-hero bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to meet your unique property needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group bg-gradient-card border-0 shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-1 animate-slideInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 relative">
                  <div className="w-20 h-20 mx-auto bg-muted/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className={`w-10 h-10 ${service.color} group-hover:animate-float`} />
                  </div>
                </div>
                
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;