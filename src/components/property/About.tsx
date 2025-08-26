import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import founderImg from "@/assets/founder.jpeg";
import { Award, Users, Building, Target } from "lucide-react";

const About = () => {
  const achievements = [
    { icon: Building, number: "20+", label: "Properties Sold" },
  { icon: Users, number: "5+", label: "Years Experience" },
    { icon: Award, number: "98%", label: "Client Satisfaction" },
    { icon: Target, number: "24/7", label: "Customer Support" }
  ];

  // AnimatedNumber component with trigger
  const AnimatedNumber = ({ value, duration = 1500, start }) => {
    const [display, setDisplay] = React.useState(0);
    const [done, setDone] = React.useState(false);
    React.useEffect(() => {
      if (!start) return;
      let startNum = 0;
      // Extract numeric part and suffix
      const match = String(value).match(/^(\d+)(.*)$/);
      let end = match ? parseInt(match[1]) : 0;
      let suffix = match ? match[2] : '';
      if (!end) {
        setDisplay(0);
        setDone(true);
        return;
      }
      let startTime;
      function animate(ts) {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        setDisplay(Math.floor(progress * (end - startNum) + startNum));
        if (progress < 1) requestAnimationFrame(animate);
        else {
          setDisplay(end);
          setDone(true);
        }
      }
      requestAnimationFrame(animate);
      return () => {};
    }, [value, duration, start]);
    if (typeof value === 'string' && value.match(/^(\d+)(.*)$/)) {
      const match = value.match(/^(\d+)(.*)$/);
      const suffix = match ? match[2] : '';
      return <span>{display}{done ? suffix : ''}</span>;
    }
    return <span>{value}</span>;
  };

  // Intersection Observer to trigger animation
  const [animate, setAnimate] = React.useState(false);
  const sectionRef = React.useRef(null);
  React.useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
  <section id="about" className="py-6 bg-gradient-to-br from-white via-muted/30 to-white" ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto rounded-2xl shadow-xl bg-white/90 p-8 flex flex-col items-center">
          <img src={founderImg} alt="Founder" className="w-32 h-32 rounded-full object-cover shadow-lg mb-6 border-4 border-primary" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent text-center">
            About Founder
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-center">
            With over 15 years of excellence in real estate, our founder has established Padam Property Planner as a trusted name in premium property solutions. Specializing in luxury residential and commercial properties, the founder provides unmatched expertise and personalized service.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full mb-4">
            {achievements.map((item, index) => (
              <Card
                key={item.label}
                className="bg-gradient-card border-0 shadow-card hover:shadow-hover transition-all duration-500 animate-slideInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-2">
                    <div className="w-12 h-12 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1"><AnimatedNumber value={item.number} start={animate} /></div>
                  <div className="text-muted-foreground font-medium text-sm">{item.label}</div>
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