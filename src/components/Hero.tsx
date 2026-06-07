import { motion } from "motion/react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start bg-brand-primary text-white overflow-hidden pt-20"
    >
      {/* Skyscraper background with heavy dark vignette overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/trece_hero_1780614996992.png"
          alt="TRECE rascacielos premium"
          className="w-full h-full object-cover opacity-35 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-transparent to-brand-primary/50" />
      </div>

      {/* Main hero copy, styled horizontally aligned on left side */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 md:px-12 py-24 md:py-32 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6 text-left">
          {/* Accent block line decoration */}
          <div className="w-12 h-1 bg-brand-accent mb-6" />

          {/* Heading */}
          <h1
            id="hero-heading"
            className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-white"
          >
            Arquitectura, Diseño y Construcción con Calidad Profesional
          </h1>

          {/* Subparagraph */}
          <p
            id="hero-subparagraph"
            className="font-sans text-base sm:text-lg md:text-xl text-neutral-300 font-light leading-relaxed max-w-2xl"
          >
            Transformamos ideas en espacios funcionales, modernos y sostenibles con el rigor técnico que define la excelencia.
          </p>

          {/* CTA Buttons in Row */}
          <div
            id="hero-cta-group"
            className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md sm:max-w-none"
          >
            <button
              id="hero-btn-portfolio"
              onClick={() => onNavigate("portfolio")}
              className="bg-white text-brand-primary font-bold text-xs sm:text-sm tracking-[0.15em] uppercase px-8 py-4 content-center text-center transition-all hover:bg-brand-accent hover:text-brand-primary duration-250 rounded-none cursor-pointer"
            >
              VER PROYECTOS
            </button>

            <button
              id="hero-btn-quote"
              onClick={() => onNavigate("contact")}
              className="bg-transparent text-white border border-white font-bold text-xs sm:text-sm tracking-[0.15em] uppercase px-8 py-4 content-center text-center transition-all hover:bg-white hover:text-brand-primary duration-250 rounded-none cursor-pointer"
            >
              SOLICITAR COTIZACIÓN
            </button>
          </div>
        </div>
      </div>

      {/* Bottom sliding elegant element indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50">
        <span className="text-[9px] uppercase tracking-[0.3em] text-white font-semibold">Scroll</span>
        <div className="w-[1px] h-10 bg-white/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-brand-accent animate-[bounce_2s_infinite]" />
        </div>
      </div>
    </section>
  );
}
