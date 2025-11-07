import { useRef } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import VideoShowcase from "@/components/VideoShowcase";
import ContactForm from "@/components/ContactForm";

const Index = () => {
  const sectionsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const scrollToSection = (section: string) => {
    const element = sectionsRef.current[section];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation onNavigate={scrollToSection} />
      
      <div ref={(el) => (sectionsRef.current["hero"] = el)}>
        <Hero />
      </div>
      
      <div ref={(el) => (sectionsRef.current["about"] = el)}>
        <About />
      </div>
      
      <div ref={(el) => (sectionsRef.current["varnan"] = el)}>
        <Stats />
      </div>
      
      <div ref={(el) => (sectionsRef.current["services"] = el)}>
        <Services />
      </div>
      
      <div ref={(el) => (sectionsRef.current["stories"] = el)}>
        <VideoShowcase />
      </div>
      
      <div ref={(el) => (sectionsRef.current["contact"] = el)}>
        <ContactForm />
      </div>
    </div>
  );
};

export default Index;
