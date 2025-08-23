import Hero from "@/components/property/Hero";
import FeaturedProperties from "@/components/property/FeaturedProperties";
import Services from "@/components/property/Services";
import About from "@/components/property/About";
import Contact from "@/components/property/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedProperties />
      <Services />
      <About />
      <Contact />
    </div>
  );
};

export default Index;