import { Eye, Compass } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="bg-brand-surface py-20 md:py-28 text-brand-primary border-b border-neutral-200 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Descriptive texts & Cards */}
          <div id="about-content" className="lg:col-span-7 flex flex-col space-y-6">
            <span
              id="about-tagline"
              className="text-xs font-bold text-brand-accent tracking-[0.2em] uppercase"
            >
              SOBRE NOSOTROS
            </span>
            
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight leading-snug"
            >
              Forjando el futuro de la arquitectura contemporánea
            </h2>
            
            <p
              id="about-body"
              className="text-neutral-600 text-sm sm:text-base leading-relaxed"
            >
              TRECE Arquitectura y Construcción es una empresa especializada en consultoría técnica, diseño arquitectónico, urbanismo, construcción, remodelación, diseño de interiores, visualización 3D y fotografía con drones. La empresa desarrolla proyectos residenciales, comerciales, institucionales y urbanísticos en diferentes ciudades de Colombia.
            </p>

            {/* Mision / Vision Grid Cards */}
            <div id="about-features-container" className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {/* Card Misión */}
              <div
                id="about-card-mision"
                className="bg-white p-6 border-l-4 border-brand-accent shadow-sm flex flex-col space-y-3 rounded-none hover:shadow-md transition-shadow"
              >
                <div className="text-brand-accent flex items-center space-x-2">
                  <Compass size={20} />
                  <span className="text-xs font-bold tracking-[0.1em] uppercase">Misión</span>
                </div>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Excelencia en cada detalle constructivo y diseño funcional, superando las expectativas técnicas tradicionales.
                </p>
              </div>

              {/* Card Visión */}
              <div
                id="about-card-vision"
                className="bg-white p-6 border-l-4 border-brand-accent shadow-sm flex flex-col space-y-3 rounded-none hover:shadow-md transition-shadow"
              >
                <div className="text-brand-accent flex items-center space-x-2">
                  <Eye size={20} />
                  <span className="text-xs font-bold tracking-[0.1em] uppercase">Visión</span>
                </div>
                <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">
                  Liderar la transformación urbana sostenible para el año 2030, diseñando proyectos respetuosos con su entorno.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual illustration with Gold Overlay Badge */}
          <div id="about-visual" className="lg:col-span-5 relative">
            <div className="relative overflow-hidden w-full h-[350px] sm:h-[450px]">
              <img
                src="/src/assets/images/trece_concrete_1780615010745.png"
                alt="Formas de concreto de alta gama TRECE"
                className="w-full h-full object-cover grayscale brightness-90 hover:scale-102 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlap Badge */}
              <div
                id="about-metric-badge"
                className="absolute bottom-0 left-0 bg-brand-accent text-brand-primary p-6 md:p-8 flex flex-col justify-center max-w-[200px]"
              >
                <span className="text-2xl font-extrabold tracking-tight">100%</span>
                <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-brand-primary/80 mt-1">
                  COMPROMISO
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
