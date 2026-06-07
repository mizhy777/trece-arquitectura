import { useState, useMemo } from "react";
import { Search, ChevronDown, MoveRight, X, Calendar, MapPin, Minimize2, User, FolderOpen } from "lucide-react";
import { Project, PORTFOLIO_PROJECTS } from "../types";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState<string>(" "); // starts with empty space or empty string
  const [realSearchQuery, setRealSearchQuery] = useState<string>("");
  const [sortOrder, setSortOrder] = useState<"A-Z" | "Z-A">("A-Z");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    "Todos",
    "Diseños Urbanos",
    "Diseño Arquitectónico",
    "Diseño de Interiores",
    "Visualización 3D y Renderizado",
    "Remodelaciones",
    "Fotografía Drone"
  ];

  // Dynamic counter of projects by category (based on current search query)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      Todos: 0
    };
    categories.forEach(cat => {
      counts[cat] = 0;
    });

    const searchFiltered = PORTFOLIO_PROJECTS.filter((p) => {
      if (realSearchQuery.trim() === "") return true;
      const q = realSearchQuery.toLowerCase();
      return p.name.toLowerCase().includes(q);
    });

    searchFiltered.forEach((p) => {
      counts["Todos"]++;
      if (counts[p.category] !== undefined) {
        counts[p.category]++;
      }
    });

    return counts;
  }, [realSearchQuery]);

  // Main filter and sort mechanism
  const filteredProjects = useMemo(() => {
    let result = [...PORTFOLIO_PROJECTS];

    // 1. Filter by search query (Search by name using filter() and includes())
    if (realSearchQuery.trim() !== "") {
      const q = realSearchQuery.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    // 2. Filter by category tab using filter()
    if (selectedCategory !== "Todos") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 3. Sort alphabetically using sort()
    result.sort((a, b) => {
      if (sortOrder === "A-Z") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });

    return result;
  }, [selectedCategory, realSearchQuery, sortOrder]);

  // Group projects automatically by category for the "Todos" view
  const projectsByCategory = useMemo(() => {
    const grouped: Record<string, Project[]> = {};
    
    // We only group when selectedCategory is "Todos"
    if (selectedCategory === "Todos") {
      filteredProjects.forEach((project) => {
        if (!grouped[project.category]) {
          grouped[project.category] = [];
        }
        grouped[project.category].push(project);
      });
    }
    
    return grouped;
  }, [filteredProjects, selectedCategory]);

  return (
    <section
      id="portfolio"
      className="bg-brand-surface py-20 md:py-28 text-brand-primary border-b border-neutral-200 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header centered */}
        <div id="projects-header" className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-accent tracking-[0.2em] uppercase">
            PORTAFOLIO
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight mt-2">
            Galería de Excelencia
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2 font-medium">
            Explore nuestras obras clasificadas y filtradas en tiempo real. Demostración de algoritmos de ordenamiento y búsqueda.
          </p>
        </div>

        {/* Filter bar, search form, and sorting row */}
        <div
          id="portfolio-controls"
          className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 pb-8 border-b border-neutral-200 mb-10"
        >
          {/* Scrollable category selector with Dynamic Counter */}
          <div
            id="portfolio-tabs"
            className="flex items-center space-x-2 overflow-x-auto scrollbar-none pb-2 lg:pb-0"
          >
            {categories.map((cat) => (
              <button
                id={`portfolio-tab-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-bold uppercase tracking-[0.05em] px-4 py-2.5 border rounded-none transition-all cursor-pointer flex-shrink-0 flex items-center space-x-2 ${
                  selectedCategory === cat
                    ? "bg-brand-primary text-white border-brand-primary"
                    : "bg-white text-neutral-600 border-neutral-200 hover:border-brand-accent"
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  selectedCategory === cat ? "bg-brand-accent text-brand-primary" : "bg-neutral-100 text-neutral-500"
                }`}>
                  {categoryCounts[cat]}
                </span>
              </button>
            ))}
          </div>

          {/* Search tool & dropdown in row */}
          <div id="portfolio-actions" className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {/* Search inputs */}
            <div className="relative flex-grow sm:w-64">
              <input
                id="portfolio-search-input"
                type="text"
                placeholder="Buscar por nombre de proyecto..."
                value={realSearchQuery}
                onChange={(e) => setRealSearchQuery(e.target.value)}
                className="w-full bg-white text-xs text-brand-primary font-medium tracking-[0.05em] pl-10 pr-4 py-3 border border-neutral-300 rounded-none focus:outline-none focus:border-brand-accent"
              />
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            </div>

            {/* A-Z Sort Select */}
            <div className="relative">
              <select
                id="portfolio-sort-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "A-Z" | "Z-A")}
                className="appearance-none bg-white font-semibold text-xs tracking-[0.1em] text-neutral-700 pl-4 pr-10 py-3 border border-neutral-300 rounded-none focus:outline-none focus:border-brand-accent cursor-pointer uppercase w-full sm:w-auto"
              >
                <option value="A-Z">A-Z (Ascendente)</option>
                <option value="Z-A">Z-A (Descendente)</option>
              </select>
              <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500" />
            </div>
          </div>
        </div>

        {/* Dynamic Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div>
            {selectedCategory === "Todos" ? (
              /* Organized automatically according to category */
              <div className="space-y-16">
                {categories.slice(1).map((categoryName) => {
                  const categoryProjects = projectsByCategory[categoryName] || [];
                  if (categoryProjects.length === 0) return null;

                  return (
                    <div id={`category-section-${categoryName.toLowerCase().replace(/\s+/g, "-")}`} key={categoryName} className="space-y-6">
                      {/* Category Header */}
                      <div className="flex items-center space-x-3 pb-3 border-b border-neutral-200/60">
                        <FolderOpen className="text-brand-accent" size={18} />
                        <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-brand-primary">
                          {categoryName}
                        </h3>
                        <span className="bg-brand-accent/10 text-brand-accent text-xs font-bold px-2 py-0.5 rounded-none font-mono">
                          {categoryProjects.length}
                        </span>
                      </div>

                      {/* Project cards inside category */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categoryProjects.map((project) => (
                          <div
                            id={`project-card-${project.id}`}
                            key={project.id}
                            onClick={() => setActiveProject(project)}
                            className="group relative bg-white overflow-hidden shadow-sm cursor-pointer hover:shadow-lg transition-all duration-300 rounded-none border border-neutral-100"
                          >
                            {/* Image panel */}
                            <div className="aspect-4/3 overflow-hidden bg-neutral-200">
                              <img
                                src={project.image}
                                alt={project.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                              />
                            </div>

                            {/* Cover/Overlay metadata that shows on hover */}
                            <div className="absolute inset-0 bg-[#111111]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                              <span className="text-[10px] font-bold text-brand-accent tracking-[0.15em] uppercase">
                                {project.category}
                              </span>
                              
                              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-white text-sm sm:text-base font-extrabold tracking-tight mb-2">
                                  {project.name}
                                </h3>
                                <div className="flex items-center space-x-2 text-neutral-300 text-xs">
                                  <MapPin size={12} className="text-brand-accent" />
                                  <span>{project.city}</span>
                                </div>

                                <div className="mt-4 flex items-center text-brand-accent font-bold text-xs tracking-wider uppercase space-x-2">
                                  <span>Ver Detalles</span>
                                  <MoveRight size={14} />
                                </div>
                              </div>
                            </div>

                            {/* Static base metadata */}
                            <div className="p-4 border-t border-neutral-100 flex justify-between items-center bg-white">
                              <h4 className="font-extrabold text-xs sm:text-sm text-brand-primary tracking-tight truncate max-w-[70%]" title={project.name}>
                                {project.name}
                              </h4>
                              <span className="text-[8px] font-bold text-neutral-500 tracking-[0.05em] uppercase border border-neutral-200 px-2 py-0.5 truncate max-w-[28%]">
                                {project.city.split(',')[0]}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Flat Grid for single category filter selection */
              <div id="portfolio-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                  <div
                    id={`project-card-${project.id}`}
                    key={project.id}
                    onClick={() => setActiveProject(project)}
                    className="group relative bg-white overflow-hidden shadow-sm cursor-pointer hover:shadow-lg transition-all duration-300 rounded-none border border-neutral-100"
                  >
                    {/* Image panel */}
                    <div className="aspect-4/3 overflow-hidden bg-neutral-200">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Cover/Overlay metadata that shows on hover */}
                    <div className="absolute inset-0 bg-[#111111]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                      <span className="text-[10px] font-bold text-brand-accent tracking-[0.15em] uppercase">
                        {project.category}
                      </span>
                      
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-white text-sm sm:text-base font-extrabold tracking-tight mb-2">
                          {project.name}
                        </h3>
                        <div className="flex items-center space-x-2 text-neutral-300 text-xs">
                          <MapPin size={12} className="text-brand-accent" />
                          <span>{project.city}</span>
                        </div>

                        <div className="mt-4 flex items-center text-brand-accent font-bold text-xs tracking-wider uppercase space-x-2">
                          <span>Ver Detalles</span>
                          <MoveRight size={14} />
                        </div>
                      </div>
                    </div>

                    {/* Static base metadata */}
                    <div className="p-4 border-t border-neutral-100 flex justify-between items-center bg-white">
                      <h4 className="font-extrabold text-xs sm:text-sm text-brand-primary tracking-tight truncate max-w-[70%]" title={project.name}>
                        {project.name}
                      </h4>
                      <span className="text-[8px] font-bold text-neutral-500 tracking-[0.05em] uppercase border border-neutral-200 px-2 py-0.5 truncate max-w-[28%]">
                        {project.city.split(',')[0]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div id="portfolio-empty-state" className="text-center py-16 bg-white border border-neutral-200">
            <span className="text-sm font-semibold text-neutral-500 uppercase tracking-widest block mb-1">
              Sin resultados
            </span>
            <span className="text-xs text-neutral-400">
              Pruebe cambiando los filtros o ingrese un término de búsqueda diferente.
            </span>
          </div>
        )}

        {/* Fully Interactive Blueprint Lightbox Details Modal */}
        {activeProject && (
          <div
            id="portfolio-lightbox-overlay"
            className="fixed inset-0 bg-[#000000]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setActiveProject(null)}
          >
            <div
              id="portfolio-lightbox-card"
              className="bg-white w-full max-w-4xl rounded-none shadow-2xl relative overflow-hidden grid grid-cols-1 md:grid-cols-12 flex-shrink-0 animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button top-right */}
              <button
                id="portfolio-lightbox-close"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-10 bg-brand-primary text-white p-2 hover:bg-brand-accent hover:text-brand-primary transition-colors cursor-pointer rounded-none border border-transparent"
              >
                <X size={18} />
              </button>

              {/* Column Left (Col 1 to 7): Big Architectural Image */}
              <div id="lightbox-img-pane" className="md:col-span-7 bg-neutral-100 min-h-[300px] md:h-full relative">
                <img
                  src={activeProject.image}
                  alt={activeProject.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-4 bg-brand-accent text-brand-primary font-bold text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 shadow-md">
                  {activeProject.category}
                </span>
              </div>

              {/* Column Right (Col 8 to 12): Technical Specifications & Description */}
              <div id="lightbox-details-pane" className="md:col-span-5 p-8 flex flex-col justify-between">
                <div>
                  <div className="mb-6">
                    <span className="text-[10px] font-bold text-brand-accent tracking-[0.2em] uppercase">
                      ESPECIFICACIONES TÉCNICAS
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-brand-primary tracking-tight mt-1 leading-snug">
                      {activeProject.name}
                    </h3>
                  </div>

                  {/* Specification grid metadata */}
                  <div id="lightbox-specs-grid" className="grid grid-cols-2 gap-4 pb-6 border-b border-neutral-100 mb-6">
                    <div className="flex items-center space-x-2 text-brand-primary">
                      <Calendar size={14} className="text-brand-accent flex-shrink-0" />
                      <div>
                        <span className="text-[9px] text-neutral-400 block uppercase font-bold tracking-wider leading-none">Año</span>
                        <span className="text-xs font-semibold">{activeProject.year}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-brand-primary">
                      <MapPin size={14} className="text-brand-accent flex-shrink-0" />
                      <div>
                        <span className="text-[9px] text-neutral-400 block uppercase font-bold tracking-wider leading-none">Ubicación</span>
                        <span className="text-xs font-semibold truncate block max-w-[120px]">{activeProject.city}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-brand-primary">
                      <Minimize2 size={14} className="text-brand-accent flex-shrink-0" />
                      <div>
                        <span className="text-[9px] text-neutral-400 block uppercase font-bold tracking-wider leading-none">Área</span>
                        <span className="text-xs font-semibold">{activeProject.area}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-brand-primary">
                      <User size={14} className="text-brand-accent flex-shrink-0" />
                      <div>
                        <span className="text-[9px] text-neutral-400 block uppercase font-bold tracking-wider leading-none">Cliente</span>
                        <span className="text-xs font-semibold truncate block max-w-[120px]">{activeProject.client}</span>
                      </div>
                    </div>
                  </div>

                  {/* Structural descriptions */}
                  <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                    {activeProject.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <button
                    id="lightbox-cta-contact"
                    onClick={() => {
                      setActiveProject(null);
                      const el = document.getElementById("contact");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full bg-brand-primary text-white text-xs font-bold tracking-[0.15em] py-3.5 uppercase hover:bg-brand-accent hover:text-brand-primary transition-colors cursor-pointer rounded-none"
                  >
                    Cotizar Proyecto Similar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
