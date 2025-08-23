import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Users, Building, Target } from "lucide-react";

const About = () => {
  const achievements = [
    { icon: Building, number: "500+", label: "Properties Sold" },
    { icon: Users, number: "15+", label: "Years Experience" },
    { icon: Award, number: "98%", label: "Client Satisfaction" },
    { icon: Target, number: "24/7", label: "Customer Support" }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-slideInUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="bg-gradient-hero bg-clip-text text-transparent">Padam Property</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              With over 15 years of excellence in real estate, Padam Property has established itself as a trusted name in premium property solutions. We specialize in luxury residential and commercial properties, providing unmatched expertise and personalized service.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-muted-foreground">Comprehensive market analysis and strategic pricing</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-muted-foreground">Expert negotiation and transaction management</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-muted-foreground">Dedicated support from initial consultation to closing</p>
              </div>
            </div>

            <Button variant="hero" size="lg" className="group">
              Learn More About Us
              <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Button>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((item, index) => (
              <Card
                key={item.label}
                className="bg-gradient-card border-0 shadow-card hover:shadow-hover transition-all duration-500 animate-slideInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-4">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{item.number}</div>
                  <div className="text-muted-foreground font-medium">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;