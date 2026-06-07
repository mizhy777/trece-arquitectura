export interface Project {
  id: string;
  name: string; // "nombre"
  category: "Diseños Urbanos" | "Diseño Arquitectónico" | "Diseño de Interiores" | "Visualización 3D y Renderizado" | "Remodelaciones" | "Fotografía Drone"; // "categoría"
  city: string; // "ciudad"
  description: string; // "descripción"
  image: string;
  year: string;
  area: string;
  client: string;
}

export interface QuoteRequest {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  budget: string;
  description: string;
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "1",
    name: "Diagnóstico vial y señalización urbana – Chinácota",
    category: "Diseños Urbanos",
    city: "Chinácota, Norte de Santander",
    year: "2024",
    area: "N/A",
    client: "Alcaldía de Chinácota",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    description: "Estudio técnico detallado y propuesta de diseño de señalización vial para optimizar la movilidad y el tráfico turístico en el casco urbano del municipio de Chinácota."
  },
  {
    id: "2",
    name: "Diagnóstico vial y señalización urbana – Salazar",
    category: "Diseños Urbanos",
    city: "Salazar, Norte de Santander",
    year: "2024",
    area: "N/A",
    client: "Alcaldía de Salazar de las Palmas",
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80",
    description: "Plan integral de ordenamiento vial, flujo vehicular y señalización turística adaptado a la topografía e identidad colonial de Salazar de las Palmas."
  },
  {
    id: "3",
    name: "ECOHOME – Recta Corozal",
    category: "Diseño Arquitectónico",
    city: "Recta Corozal, Los Patios",
    year: "2024",
    area: "320 m²",
    client: "Familia Santana",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Vivienda unifamiliar sustentable diseñada bajo criterios bioclimáticos. Cuenta con sistemas integrados de energía solar, recolección de aguas pluviales y ventilación cruzada."
  },
  {
    id: "4",
    name: "Vivienda unifamiliar – Recta Corozal",
    category: "Diseño Arquitectónico",
    city: "Recta Corozal, Los Patios",
    year: "2023",
    area: "380 m²",
    client: "Particular",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    description: "Residencia contemporánea de volúmenes limpios y geometría elegante, que integra amplios ventanales corredizos para unificar los espacios interiores con la piscina exterior."
  },
  {
    id: "5",
    name: "Vivienda unifamiliar – Mogotes",
    category: "Fotografía Drone",
    city: "Mogotes, Santander",
    year: "2023",
    area: "290 m²",
    client: "Privado",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80",
    description: "Servicio especializado de levantamiento topográfico y registro aerofotográfico con drones de alta precisión, esenciales para el desarrollo del diseño arquitectónico en terreno escarpado."
  },
  {
    id: "6",
    name: "Vivienda multifamiliar con locales comerciales – Chapinero",
    category: "Diseño Arquitectónico",
    city: "Chapinero, Cúcuta",
    year: "2023",
    area: "850 m²",
    client: "Inversionista Local",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    description: "Edificio moderno de uso mixto que integra de manera eficiente tres locales comerciales en la primera planta y apartamentos residenciales en los niveles superiores."
  },
  {
    id: "7",
    name: "Diseño de portería para conjunto cerrado La Reserva",
    category: "Diseño Arquitectónico",
    city: "Los Patios, Norte de Santander",
    year: "2023",
    area: "75 m²",
    client: "C.C. La Reserva",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80",
    description: "Estructura de acceso y seguridad que refleja el carácter exclusivo del conjunto cerrado, usando materiales nobles como piedra local, acero corten y concreto a la vista."
  },
  {
    id: "8",
    name: "Diseño de fachada para construcción progresiva",
    category: "Remodelaciones",
    city: "Cúcuta, Norte de Santander",
    year: "2024",
    area: "160 m²",
    client: "Familia Ramírez",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    description: "Solución de fachada modular e inteligente diseñada para mantener su armonía estética y estructural en las distintas fases de crecimiento de la edificación."
  },
  {
    id: "9",
    name: "Iglesia Santa Rita de Casia",
    category: "Diseño Arquitectónico",
    city: "Los Patios, Norte de Santander",
    year: "2022",
    area: "1,200 m²",
    client: "Diócesis de Cúcuta",
    image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño y proyección de templo católico con un concepto arquitectónico sacro moderno, enfocado en la iluminación cenital, acústica óptima y flujos de alta concurrencia."
  },
  {
    id: "10",
    name: "Casa cural y salones parroquiales Santa Rita de Casia",
    category: "Diseño Arquitectónico",
    city: "Los Patios, Norte de Santander",
    year: "2022",
    area: "450 m²",
    client: "Diócesis de Cúcuta",
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
    description: "Edificación anexa al templo dedicada a la habitabilidad y el servicio comunitario, integrando salones de eventos parroquiales, oficinas y residencia sacerdotal."
  },
  {
    id: "11",
    name: "Terraza social del edificio COMFANORTE",
    category: "Diseño de Interiores",
    city: "Cúcuta, Norte de Santander",
    year: "2024",
    area: "350 m²",
    client: "Caja de Compensación Comfanorte",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
    description: "Transformación de terraza superior en un espacio de esparcimiento corporativo que incluye áreas de café, paisajismo moderno y zonas multifuncionales al aire libre."
  },
  {
    id: "12",
    name: "Vivienda unifamiliar Chapinero",
    category: "Diseño Arquitectónico",
    city: "Chapinero, Cúcuta",
    year: "2023",
    area: "220 m²",
    client: "Privado",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    description: "Propuesta habitacional que aprovecha al máximo un lote de dimensiones reducidas, empleando patios interiores para asegurar iluminación y flujo constante de aire."
  },
  {
    id: "13",
    name: "Remodelación de fachada River Country",
    category: "Remodelaciones",
    city: "Cúcuta, Norte de Santander",
    year: "2024",
    area: "180 m²",
    client: "Particular",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    description: "Rediseño estético y modernización de la fachada principal de una residencia unifamiliar usando revestimientos texturizados, listones de madera y luminarias empotradas."
  },
  {
    id: "14",
    name: "Sede administrativa AMERICANCARGO",
    category: "Diseño Arquitectónico",
    city: "Cúcuta, Norte de Santander",
    year: "2023",
    area: "620 m²",
    client: "American Cargo Logística",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description: "Edificación de oficinas y centro administrativo logístico, proyectado con criterios de flexibilidad modular y eficiencia de circulaciones para el personal."
  },
  {
    id: "15",
    name: "Capilla Divino Niño – La Campiña",
    category: "Diseño Arquitectónico",
    city: "La Campiña, Cúcuta",
    year: "2023",
    area: "310 m²",
    client: "Comunidad Parroquial",
    image: "https://images.unsplash.com/photo-1548625361-155deea26bde?auto=format&fit=crop&w=1200&q=80",
    description: "Estructura religiosa de escala barrial que privilegia la sobriedad en sus formas y el juego de sombras en el altar mediante lucernarios lineales."
  },
  {
    id: "16",
    name: "Casa cural Parroquia Torcoroma",
    category: "Diseño Arquitectónico",
    city: "Cúcuta, Norte de Santander",
    year: "2022",
    area: "280 m²",
    client: "Parroquia Nuestra Señora de la Torcoroma",
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño habitacional y de despacho parroquial, concebido para brindar un balance óptimo entre las actividades públicas de asesoría comunitaria y la privacidad del párroco."
  },
  {
    id: "17",
    name: "Torre Miradores de la UIS",
    category: "Visualización 3D y Renderizado",
    city: "Bucaramanga, Santander",
    year: "2024",
    area: "12,500 m²",
    client: "Consorcio Miradores",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    description: "Visualización 3D fotorrealista y recorridos virtuales interactivos desarrollados para la comercialización del complejo residencial estudiantil de gran altura de Bucaramanga."
  },
  {
    id: "18",
    name: "Centro de Desarrollo Juvenil",
    category: "Diseños Urbanos",
    city: "Cali, Valle del Cauca",
    year: "2023",
    area: "2,400 m²",
    client: "Secretaría de Infraestructura de Cali",
    image: "https://images.unsplash.com/photo-1577416412292-747c6607f055?auto=format&fit=crop&w=1200&q=80",
    description: "Proyecto integral que combina equipamiento arquitectónico deportivo con espacio público, senderos verdes y áreas lúdicas al aire libre para los jóvenes."
  },
  {
    id: "19",
    name: "Centro Vacacional COMFAORIENTE",
    category: "Diseño Arquitectónico",
    city: "Chinácota, Norte de Santander",
    year: "2023",
    area: "4,500 m²",
    client: "Caja de Compensación Comfaoriente",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño maestro de cabañas campestres familiares y zonas recreativas, adaptado a la topografía inclinada y el clima fresco de Chinácota."
  },
  {
    id: "20",
    name: "Sacúdete Recreodeportivo",
    category: "Diseños Urbanos",
    city: "Paz de Ariporo, Casanare",
    year: "2022",
    area: "3,100 m²",
    client: "Alcaldía de Paz de Ariporo",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    description: "Parque comunitario integrado con canchas deportivas múltiples, gimnasios al aire libre, ciclorrutas y zonas verdes para el esparcimiento familiar."
  },
  {
    id: "21",
    name: "Local comercial D'RES",
    category: "Diseño de Interiores",
    city: "Cúcuta, Norte de Santander",
    year: "2024",
    area: "120 m²",
    client: "D'RES Boutique",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
    description: "Interiorismo comercial enfocado en optimizar el visual merchandising de indumentaria, usando iluminación de acento y rieles de acero negro en contraste con maderas claras."
  },
  {
    id: "22",
    name: "Local comercial NATUCAMPO – Ventura Plaza",
    category: "Diseño de Interiores",
    city: "Ventura Plaza, Cúcuta",
    year: "2024",
    area: "85 m²",
    client: "Alimentos Natucampo",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño interior comercial ecológico y biofílico. Incorpora jardines verticales artificiales e iluminación cálida para resaltar la frescura de los productos agrícolas exhibidos."
  },
  {
    id: "23",
    name: "Barbería Chevalier",
    category: "Diseño de Interiores",
    city: "Cúcuta, Norte de Santander",
    year: "2023",
    area: "60 m²",
    client: "Chevalier Barber",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80",
    description: "Espacio comercial de estilo industrial y vintage, con acabados en ladrillo a la vista, sillones clásicos de barbería y detalles metálicos que generan una atmósfera masculina elegante."
  },
  {
    id: "24",
    name: "Oficina multifuncional",
    category: "Diseño de Interiores",
    city: "Cúcuta, Norte de Santander",
    year: "2023",
    area: "110 m²",
    client: "Estudio Creativo Particular",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    description: "Adecuación interior de oficina corporativa con mobiliario modular flexible que facilita transiciones rápidas entre trabajo colaborativo y dinámicas individuales."
  },
  {
    id: "25",
    name: "Consultorio odontológico – Caobos",
    category: "Diseño de Interiores",
    city: "Caobos, Cúcuta",
    year: "2024",
    area: "75 m²",
    client: "Clínica Dental DentalCare",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
    description: "Interiorismo clínico que reduce el estrés del paciente a través de tonalidades beige, maderas claras, iluminación indirecta difusa y una óptima zonificación higiénica."
  },
  {
    id: "26",
    name: "Coworking COMFANORTE",
    category: "Diseño de Interiores",
    city: "Cúcuta, Norte de Santander",
    year: "2024",
    area: "420 m²",
    client: "Caja de Compensación Comfanorte",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño y equipamiento ergonómico de espacios compartidos de trabajo. Cuenta con cabinas acústicas individuales, salas de juntas equipadas y zonas de networking dinámico."
  },
  {
    id: "27",
    name: "Óptica ZUGO",
    category: "Diseño de Interiores",
    city: "Cúcuta, Norte de Santander",
    year: "2023",
    area: "90 m²",
    client: "Óptica Zugo S.A.",
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño comercial minimalista que destaca la exhibición de monturas oftálmicas mediante nichos geométricos de iluminación empotrada y espejos biselados."
  },
  {
    id: "28",
    name: "Vivienda multifamiliar – Barrancabermeja",
    category: "Diseño Arquitectónico",
    city: "Barrancabermeja, Santander",
    year: "2024",
    area: "1,650 m²",
    client: "Constructora del Río",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80",
    description: "Proyecto residencial multifamiliar de cinco niveles con diseño de fachada ventilada y aleros pronunciados, optimizado térmicamente para el clima cálido húmedo."
  },
  {
    id: "29",
    name: "Aulas prefabricadas – Mompox",
    category: "Diseño Arquitectónico",
    city: "Mompox, Bolívar",
    year: "2023",
    area: "540 m²",
    client: "Gobernación de Bolívar",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
    description: "Módulos de aprendizaje escolar prefabricados con paneles sándwich termoisolantes, diseñados para un ensamble rápido y alta durabilidad en entornos ribereños."
  },
  {
    id: "30",
    name: "Cocina industrial – Bucaramanga",
    category: "Diseño de Interiores",
    city: "Bucaramanga, Santander",
    year: "2023",
    area: "140 m²",
    client: "Servicios Alimenticios del Oriente",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    description: "Diseño de distribución y flujos para cocina industrial con estándares higiénico-sanitarios rigurosos, priorizando áreas en acero inoxidable y circulaciones eficientes."
  }
];

