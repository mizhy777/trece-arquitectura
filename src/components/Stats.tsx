export default function Stats() {
  const statsList = [
    { value: "30+", label: "Proyectos Documentados" },
    { value: "Nacional", label: "Múltiples Ciudades de Colombia" },
    { value: "3 Sectores", label: "Residencial, Comercial e Institucional" },
    { value: "Integral", label: "Desde el Diseño hasta la Ejecución" },
    { value: "3D Render", label: "Especialización en Visualización" }
  ];

  return (
    <section
      id="stats-banner"
      className="bg-[#0b0a0a] text-white py-12 md:py-16 border-b border-white/5 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 divide-y md:divide-y-0 lg:divide-x lg:divide-neutral-800">
          {statsList.map((stat, i) => (
            <div
              id={`stat-col-${i}`}
              key={i}
              className="px-4 text-center flex flex-col justify-center items-center pt-6 md:pt-4 lg:pt-0 border-neutral-800 first:border-0 lg:border-t-0"
            >
              {/* Stat number in signature Gold */}
              <span
                id={`stat-val-${i}`}
                className="text-3xl sm:text-4xl font-extrabold text-brand-accent tracking-tighter"
              >
                {stat.value}
              </span>
              {/* Stat descriptive tag */}
              <span
                id={`stat-desc-${i}`}
                className="text-[11px] sm:text-xs font-semibold text-neutral-300 tracking-[0.08em] uppercase mt-2 block max-w-[180px]"
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
