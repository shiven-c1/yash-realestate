import Hero from "@/components/property/Hero";
import FeaturedProperties from "@/components/property/FeaturedProperties";
import PropertyVideos from "@/components/property/PropertyVideos";
import About from "@/components/property/About";
import Contact from "@/components/property/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedProperties />
      <PropertyVideos />
      <About />
      <Contact />
    </div>
  );
};

export default Index;