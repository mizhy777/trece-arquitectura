import { useState } from "react";
import { Building2, Compass, Hammer, ChevronRight, Check } from "lucide-react";

interface ServiceSubSection {
  num: string;
  title: string;
  desc: string;
  items: string[];
}

interface ServiceCategory {
  id: string;
  title: string;
  num: string;
  icon: typeof Building2;
  intro: string;
  subsections: ServiceSubSection[];
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>("curaduria");

  const categories: ServiceCategory[] = [
    {
      id: "curaduria",
      title: "Trámites ante Curaduría Urbana",
      num: "01",
      icon: Building2,
      intro: "Brindamos asesoramiento detallado sobre los requisitos y procedimientos necesarios para obtener la aprobación de la Curaduría Urbana. Coordinamos y gestionamos todos los trámites necesarios, desde la solicitud inicial hasta la obtención de los permisos requeridos para la ejecución de su proyecto, realizando un análisis minucioso de viabilidad según las normativas locales vigentes.",
      subsections: [
        {
          num: "01",
          title: "LICENCIAS DE CONSTRUCCIÓN",
          desc: "Te ayudamos en el trámite para la obtención de licencias de construcción en sus diferentes modalidades:",
          items: ["Obra nueva", "Modificación", "Ampliación", "Propiedad horizontal"]
        },
        {
          num: "02",
          title: "LICENCIAS DE SUBDIVISIÓN",
          desc: "Te ayudamos en el trámite para la obtención de licencias de subdivisión urbana y rural:",
          items: ["Englobes", "Desenglobes"]
        },
        {
          num: "03",
          title: "RECONOCIMIENTO DE CONSTRUCCIÓN",
          desc: "Te asesoramos en el trámite para la obtención del reconocimiento de la existencia de construcciones:",
          items: ["Vivienda", "Edificaciones"]
        }
      ]
    },
    {
      id: "consultoria",
      title: "Consultoría, Estudios Previos y Diseños",
      num: "02",
      icon: Compass,
      intro: "Desarrollamos soluciones integrales de diseño, estudios de suelos, cálculo estructural y modelado de ingeniería. Acompañamos cada fase con herramientas avanzadas de visualización fotorrealista y modelado 3D para garantizar la máxima precisión técnica, rigor normativo y excelencia espacial en cada proyecto.",
      subsections: [
        {
          num: "01",
          title: "DISEÑO URBANO",
          desc: "Desarrollamos diseños urbanos y cada uno de sus componentes:",
          items: [
            "Análisis de las necesidades del lugar.",
            "Identificación de las necesidades del entorno (análisis urbano).",
            "Definición de esquemas según normativa vigente.",
            "Conceptualización del espacio según el entorno.",
            "Paisajismo."
          ]
        },
        {
          num: "02",
          title: "DISEÑO ARQUITECTÓNICO",
          desc: "Desarrollamos diseños arquitectónicos y cada uno de sus componentes:",
          items: [
            "Levantamiento arquitectónico.",
            "Acompañamiento en la conceptualización del diseño.",
            "Distribución de espacios.",
            "Detalles constructivos."
          ]
        },
        {
          num: "03",
          title: "DISEÑO DE INTERIORES",
          desc: "Desarrollamos diseños de interiores y cada uno de sus componentes:",
          items: [
            "Levantamiento arquitectónico.",
            "Acompañamiento en la conceptualización del diseño y acabados.",
            "Distribución de mobiliario e iluminación.",
            "Detalles constructivos y despieces."
          ]
        },
        {
          num: "04",
          title: "VISUALIZACIÓN 2D Y 3D",
          desc: "Desarrollamos la previsualización arquitectónica de sus proyectos en 2 y 3 dimensiones, en programas como:",
          items: ["AutoCAD", "Sketchup", "Revit."]
        },
        {
          num: "05",
          title: "RENDERIZADO",
          desc: "Llevamos estas previsualizaciones a otro nivel, ofreciendo el servicio de renderizado de alto realismo en programas como V.ray para Sketchup, Lumion o Twinmotion con posproducción en photoshop:",
          items: [
            "Imágenes fijas fotorrealistas.",
            "Imágenes panorámicas o 360°.",
            "Video renderizado + Edición profesional."
          ]
        },
        {
          num: "06",
          title: "FOTOGRAFÍA Y VIDEO - DRONE",
          desc: "Ofrecemos servicio de registro aéreo especializado en formato de:",
          items: [
            "Fotografías aéreas de alta resolución.",
            "Videos cinemáticos.",
            "Edición de videos y fotogrametría básica."
          ]
        },
        {
          num: "07",
          title: "DISEÑO ESTRUCTURAL",
          desc: "Desarrollamos diseños estructurales y cada uno de sus componentes:",
          items: [
            "Modelado en software (Sap 2000, Etabs).",
            "Memorias de cálculo justificativas.",
            "Planos estructurales en planta y de cimentación.",
            "Despiece detallado de aceros y detalles constructivos."
          ]
        },
        {
          num: "08",
          title: "ESTUDIO DE SUELOS",
          desc: "Servicio de estudio de suelos y cada uno de sus componentes de desarrollo:",
          items: [
            "Orientación técnica con empresas certificadas en la materia.",
            "Elaboración de apiques o extracción de muestras inalteradas (NSR-10).",
            "Entrega de ensayos por parte de laboratorio certificado.",
            "Informe general de suelos, cálculo de la capacidad admisible.",
            "Recomendaciones técnicas de construcción."
          ]
        },
        {
          num: "09",
          title: "LEVANTAMIENTO TOPOGRÁFICO",
          desc: "Realizamos mediciones precisas del terreno utilizando tecnologías avanzadas:",
          items: [
            "Toma de información en campo con equipo calibrado y certificado.",
            "Amarre de puntos a mojones certificados por el IGAC.",
            "Planos de localización en el sistema único de coordenadas.",
            "Planimetría del espacio (plano general y detalles existentes en el lugar en el SISTEMA ÚNICO DE COORDENADAS).",
            "Altimetría (Curvas de nivel, perfiles longitudinales, cortes y rellenos).",
            "Informe topográfico final."
          ]
        },
        {
          num: "10",
          title: "DISEÑO HIDROSANITARIO",
          desc: "Desarrollamos diseños hidrosanitarios y cada uno de sus componentes:",
          items: [
            "Identificación de puntos de abastecimiento de agua potable y salidas sanitarias.",
            "Planteamiento y diseño de redes de distribución y recolección.",
            "Memorias de cálculo detalladas de la red.",
            "Planos en planta y esquemas de detalles."
          ]
        },
        {
          num: "11",
          title: "DISEÑO ELÉCTRICO",
          desc: "Desarrollamos diseños eléctricos y cada uno de sus componentes:",
          items: [
            "Identificación de fuentes y acometidas eléctricas.",
            "Planteamiento y diseño de redes de distribución de potencia e iluminación.",
            "Memorias de cálculo de la red eléctrica.",
            "Planos en planta, cuadros de cargas y diagramas unifilares.",
            "Informe general firmado."
          ]
        },
        {
          num: "12",
          title: "DISEÑO RED DE VOZ Y DATOS",
          desc: "Desarrollamos diseños de redes de conectividad según las necesidades del espacio:",
          items: [
            "Planteamiento y diseño de cableado estructurado y redes de voz y datos.",
            "Memorias de cálculo de la red y especificaciones de equipos.",
            "Planos en planta y diagramas de rack.",
            "Informe general de telecomunicaciones."
          ]
        },
        {
          num: "13",
          title: "COSTOS Y PRESUPUESTO",
          desc: "Costos y presupuesto detallado para la planeación financiera de la obra:",
          items: [
            "Presupuesto general detallado por capítulos.",
            "Análisis de Precios Unitarios (APU).",
            "Desglose de porcentaje AIU (Administración, Imprevistos, Utilidad).",
            "Listado consolidado de materiales y especificaciones.",
            "Listado de equipos y herramientas requeridas.",
            "Conformación de cuadrillas y desglose de costos de personal según SMMLV.",
            "Pliego de especificaciones técnicas."
          ]
        },
        {
          num: "14",
          title: "PROGRAMACIÓN DE OBRA",
          desc: "Planeación temporal y control operativo del proceso constructivo:",
          items: [
            "Estructura de Desglose de Trabajo (EDT).",
            "Matriz de tiempos y secuencias lógicas.",
            "Matriz de actividades y dependencias de obra.",
            "Flujo de fondos estimado semanal y mensualizado.",
            "Diagrama de Gantt del proyecto.",
            "Diagrama Pert-CPM para rutas críticas.",
            "Entrega de archivos en Excel y Microsoft Project."
          ]
        },
        {
          num: "15",
          title: "INTERVENTORÍA",
          desc: "Garantizamos el cumplimiento normativo, la calidad y el control de obra mediante:",
          items: [
            "Estudio, revisión e informe de la información inicial de obra.",
            "Control y seguimiento de pólizas de estabilidad y cumplimiento.",
            "Estricto seguimiento a la calidad y procesos en la ejecución de obra.",
            "Control de calidad y aprobación de materiales en obra.",
            "Control de programación física e hitos contractuales.",
            "Elaboración de informes de estado semanales y mensuales.",
            "Desarrollo, moderación y actas de comités técnicos.",
            "Articulación fluida de la relación contratista-cliente.",
            "Liquidación final de contratos y actas de recibo."
          ]
        }
      ]
    },
    {
      id: "construccion",
      title: "Construcción y Dirección de Obra",
      num: "03",
      icon: Hammer,
      intro: "Materializamos proyectos con altos estándares de precisión técnica, control presupuestario estricto y cumplimiento riguroso de tiempos. Llevamos a la realidad cada diseño mediante una supervisión minuciosa y coordinación de equipos multidisciplinarios especializados.",
      subsections: [
        {
          num: "01",
          title: "EJECUCIÓN DE OBRA",
          desc: "Brindamos dirección, supervisión y ejecución completa del proyecto a través de:",
          items: [
            "Dirección y acompañamiento técnico continuo hasta la entrega final y liquidación de la obra.",
            "Determinación técnica, compra y acompañamiento en la selección de materiales premium.",
            "Asesoramiento y gestión estratégica de proveedores y subcontratistas.",
            "Construcción fiel y rigurosa bajo diseños previamente aprobados.",
            "Disposición de cuadrillas operativas expertas en las diferentes áreas.",
            "Optimización de recursos y excelente manejo y control de desperdicios de materiales."
          ]
        },
        {
          num: "02",
          title: "REMODELACIÓN",
          desc: "Optimizamos, modernizamos y revalorizamos espacios existentes a través de:",
          items: [
            "Dirección y acompañamiento de la remodelación hasta la entrega final y liquidación.",
            "Adecuaciones espaciales y estructurales bajo diseños técnicos previos.",
            "Determinación, compra y acompañamiento en la selección de materiales idóneos.",
            "Definición y coordinación de subcontratos específicos (acabados, instalaciones).",
            "Disposición de cuadrillas expertas en demoliciones controladas e interiorismo.",
            "Optimización de presupuesto y plazos de entrega reducidos."
          ]
        },
        {
          num: "03",
          title: "SUPERVISIÓN DE OBRA",
          desc: "Garantizamos la fidelidad técnica, estructural y estética mediante auditorías:",
          items: [
            "Revisiones periódicas de obra y auditoría de la calidad de la ejecución.",
            "Verificación estricta del cumplimiento de diseños estructurales y arquitectónicos.",
            "Verificación de cumplimiento de las especificaciones técnicas del proyecto.",
            "Planteamiento oportuno de soluciones y ajustes técnicos en obra."
          ]
        }
      ]
    }
  ];

  const currentCategory = categories.find((cat) => cat.id === activeCategory) || categories[0];
  const CategoryIcon = currentCategory.icon;

  return (
    <section
      id="services"
      className="bg-brand-surface py-20 md:py-28 text-brand-primary border-b border-neutral-200 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header Section */}
        <div id="services-header" className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-brand-accent tracking-[0.2em] uppercase">
            NUESTROS SERVICIOS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight">
            Soluciones Integrales y Especializadas
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl mx-auto font-medium">
            Brindamos servicios profesionales de ingeniería, arquitectura y trámites urbanos con precisión, rigor y altos estándares de calidad.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div 
          id="services-tabs-container"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {categories.map((category) => {
            const isActive = category.id === activeCategory;
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`group text-left p-6 border-l-4 transition-all duration-300 flex flex-col justify-between cursor-pointer rounded-none min-h-[140px] ${
                  isActive
                    ? "bg-brand-primary text-white border-brand-accent shadow-md"
                    : "bg-white text-brand-primary border-neutral-200 hover:border-brand-accent shadow-sm hover:shadow"
                }`}
              >
                <div className="flex justify-between items-start w-full">
                  <div className={`p-2 transition-colors duration-300 ${isActive ? "bg-white/10 text-brand-accent" : "bg-neutral-50 text-neutral-400 group-hover:text-brand-accent"}`}>
                    <Icon size={20} />
                  </div>
                  <span className={`text-[10px] font-bold tracking-wider ${isActive ? "text-white/40" : "text-neutral-300"}`}>
                    {category.num}
                  </span>
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold tracking-wide uppercase mt-4">
                  {category.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Selected Category Details & Subsections */}
        <div id="services-details-panel" className="space-y-12 animate-fade-in">
          
          {/* Category Intro Block */}
          <div className="bg-white border border-neutral-200 p-8 flex flex-col lg:flex-row gap-8 items-start lg:items-center">
            <div className="p-4 bg-brand-surface text-brand-accent border border-neutral-100 flex-shrink-0">
              <CategoryIcon size={36} />
            </div>
            <div className="space-y-2 max-w-4xl">
              <h3 className="text-lg font-extrabold uppercase tracking-wider text-brand-primary">
                {currentCategory.title}
              </h3>
              <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed font-medium">
                {currentCategory.intro}
              </p>
            </div>
          </div>

          {/* Subsections Grid Layout */}
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
                Sub-Servicios ({currentCategory.subsections.length})
              </span>
            </div>

            <div 
              id="services-subsections-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentCategory.subsections.map((sub, idx) => (
                <div
                  key={sub.num}
                  id={`subsection-card-${idx}`}
                  className="bg-white border-t-4 border-neutral-200 hover:border-brand-accent p-6 flex flex-col justify-between hover:shadow-md transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-brand-accent tracking-widest bg-brand-surface px-2 py-1 uppercase">
                        N° {sub.num}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-sm font-extrabold text-brand-primary tracking-tight uppercase leading-snug">
                      {sub.title}
                    </h4>

                    <p className="text-[11px] sm:text-xs text-neutral-500 leading-normal font-semibold">
                      {sub.desc}
                    </p>

                    {/* Technical details items list */}
                    <ul className="space-y-2 pt-2 border-t border-neutral-100">
                      {sub.items.map((item, itemIdx) => (
                        <li 
                          key={itemIdx} 
                          className="flex items-start text-[11px] sm:text-xs text-neutral-600 leading-normal font-medium"
                        >
                          <ChevronRight size={12} className="text-brand-accent mr-1.5 mt-0.5 flex-shrink-0 transition-transform group-hover:translate-x-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
