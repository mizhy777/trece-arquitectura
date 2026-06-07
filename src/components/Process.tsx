export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Consulta",
      desc: "Definimos objetivos y alcances.",
    },
    {
      num: "02",
      title: "Diseño",
      desc: "Conceptualización arquitectónica.",
    },
    {
      num: "03",
      title: "Planeación",
      desc: "Gestión técnica y presupuestal.",
    },
    {
      num: "04",
      title: "Obra",
      desc: "Ejecución con alta precisión.",
    },
    {
      num: "05",
      title: "Entrega",
      desc: "Revisión final y garantía.",
    },
  ];

  return (
    <section
      id="process"
      className="bg-[#0b0a0a] text-white py-20 md:py-24 border-b border-white/5 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Title center */}
        <div id="process-header" className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-accent tracking-[0.2em] uppercase">
            EL PROCESO
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight mt-2">
            Cómo construimos su visión
          </h2>
        </div>

        {/* Modular steps pipeline layout */}
        <div id="process-pipeline" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative">
          
          {/* Subtle line spanning background on desktop */}
          <div className="hidden lg:block absolute left-4 right-4 top-1/2 -translate-y-16 h-[1px] bg-white/10 z-0" />

          {steps.map((step, idx) => (
            <div
              id={`process-step-${step.num}`}
              key={step.num}
              className="flex flex-col items-center text-center relative z-10 px-4 group"
            >
              {/* Sharp Yellow/Gold square badge box */}
              <div
                id={`process-badge-${idx}`}
                className="w-12 h-12 bg-brand-accent text-brand-primary font-extrabold text-base flex items-center justify-center rounded-none shadow-md mb-6 group-hover:scale-105 transition-transform duration-300"
              >
                {step.num}
              </div>

              {/* Step info values */}
              <h3 className="text-base font-extrabold tracking-tight text-white mb-2 uppercase">
                {step.title}
              </h3>
              
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-[180px] sm:max-w-none">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
