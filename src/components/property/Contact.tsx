import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 90824 40077"],
      color: "text-primary"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@yashrealestate.com", "sales@yashrealestate.com"],
      color: "text-accent"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Mumbai, Maharashtra", "India"],
      color: "text-success"
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Mon - Fri: 9:00 AM - 7:00 PM", "Sat - Sun: 10:00 AM - 5:00 PM"],
      color: "text-luxury"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Get expert advice from our property advisors for detailed information
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6">
            Fill out the form below and our team will help you find the best property for your budget.
          </p>
          <div className="max-w-lg mx-auto">
            <Card className="bg-white border shadow-lg animate-slideInUp">
              <CardContent className="p-8">
                <form
                  className="space-y-6 text-left"
                  onSubmit={e => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const name = (form.elements.namedItem('name') as HTMLInputElement)?.value || '';
                    const number = (form.elements.namedItem('number') as HTMLInputElement)?.value || '';
                    const budget = (form.elements.namedItem('budget') as HTMLInputElement)?.value || '';
                    const msg = encodeURIComponent(`Name: ${name}\nNumber: ${number}\nBudget: ${budget}`);
                    window.open(`https://wa.me/919082440077?text=${msg}`, '_blank');
                  }}
                >
                  <div className="mb-6">
                    <label className="block text-base font-semibold mb-2 text-gray-700">Name</label>
                    <Input name="name" placeholder="Your Name" required className="bg-gray-50 border rounded-lg px-4 py-3 focus:bg-white focus:border-primary transition-all duration-200 text-left" />
                  </div>
                  <div className="mb-6">
                    <label className="block text-base font-semibold mb-2 text-gray-700">Number</label>
                    <Input name="number" placeholder="Your Mobile Number" required className="bg-gray-50 border rounded-lg px-4 py-3 focus:bg-white focus:border-primary transition-all duration-200 text-left" />
                  </div>
                  <div className="mb-6">
                    <label className="block text-base font-semibold mb-2 text-gray-700">Budget</label>
                    <Input name="budget" placeholder="Your Budget" required className="bg-gray-50 border rounded-lg px-4 py-3 focus:bg-white focus:border-primary transition-all duration-200 text-left" />
                  </div>
                  <Button type="submit" variant="hero" size="lg" className="w-full group rounded-lg text-lg font-bold">
                    Send on WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex flex-col items-center mt-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent text-center">
            Our Office Location
          </h2>
          <div className="w-full max-w-4xl">
            <div className="relative" style={{ paddingTop: '56.25%' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d235.6543421555251!2d73.00240809887421!3d19.08704951902114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e0!3m2!1sen!2sin!4v1756432912953!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;