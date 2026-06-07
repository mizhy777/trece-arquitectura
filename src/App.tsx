import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import QuoteForm from "./components/QuoteForm";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  const handleScrollToSegment = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      // Offset for sticky navbar height (under dynamic calculations)
      const navbarOffset = 70;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-primary selection:bg-brand-accent selection:text-brand-primary overflow-x-hidden font-sans antialiased">
      {/* 1. Header Toolbar Navigation */}
      <Navbar onNavigate={handleScrollToSegment} />

      {/* 2. Panoramic Intro Hero Block */}
      <Hero onNavigate={handleScrollToSegment} />

      {/* 3. Metric Milestones Stripe */}
      <Stats />

      {/* 4. About Us section with metric elements */}
      <About />

      {/* 5. Complete Architectural Engineering Services */}
      <Services />

      {/* 6. Dynamic Searchable Portfolio Gallery & Lightbox */}
      <Projects />

      {/* 7. Detailed Construction Milestones workflow layout */}
      <Process />

      {/* 8. Interactive quotation form segment */}
      <QuoteForm />

      {/* 9. Visual footer & Newsletter subscription */}
      <Footer />

      {/* 10. Sticky contact widgets */}
      <FloatingButtons />
    </div>
  );
}
