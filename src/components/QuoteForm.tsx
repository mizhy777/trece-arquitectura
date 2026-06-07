import { useState, ChangeEvent, FormEvent } from "react";
import { Phone, CheckCircle } from "lucide-react";
import { QuoteRequest } from "../types";

export default function QuoteForm() {
  const [formData, setFormData] = useState<QuoteRequest>({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "Consultoría y Diseño",
    budget: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Por favor rellene los campos requeridos: Nombre completo, Correo electrónico y Teléfono.");
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable API endpoint ingestion delay
    setTimeout(() => {
      const generatedTicket = `TR-${Math.floor(1000 + Math.random() * 9000)}`;
      setTicketId(generatedTicket);
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      serviceType: "Consultoría y Diseño",
      budget: "",
      description: "",
    });
    setSubmitSuccess(false);
  };

  return (
    <section
      id="contact"
      className="bg-brand-surface py-20 md:py-28 text-brand-primary border-b border-neutral-200 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Column Left (Col 1 to 5): Contacts & Copy */}
          <div id="contact-info-block" className="lg:col-span-5 flex flex-col space-y-6">
            <span className="text-xs font-bold text-brand-accent tracking-[0.2em] uppercase">
              COTIZACIÓN
            </span>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-primary tracking-tight leading-snug">
              Inicie su proyecto hoy
            </h2>
            
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              Complete el formulario y un especialista técnico de TRECE se pondrá en contacto en menos de 24 horas para agendar su primera sesión consultiva.
            </p>

            <div id="contact-details-list" className="space-y-6 pt-4 border-t border-neutral-200">
              <div className="flex items-center space-x-3 text-neutral-700">
                <Phone size={18} className="text-brand-accent flex-shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">+57 300 421 0734</span>
              </div>

              <div className="pt-2">
                <a
                  id="contact-whatsapp-cta"
                  href="https://wa.me/3004210734"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-[#25D366] text-white text-xs font-bold tracking-[0.15em] px-6 py-3.5 uppercase hover:bg-[#20ba59] transition-colors rounded-none shadow-md"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.758-3.477c1.648.977 3.254 1.486 4.795 1.488 5.503.003 10.02-4.467 10.023-9.982.002-2.672-1.03-5.184-2.905-7.062C16.85 3.09 14.34 2.059 11.666 2.059c-5.517 0-10.031 4.471-10.034 9.985-.001 1.796.48 3.553 1.39 5.112l-.993 3.63 3.72-.963zm12.386-7.391c-.305-.153-1.804-.891-2.084-.993-.28-.102-.485-.153-.689.153-.204.305-.789.993-.967 1.197-.179.204-.357.229-.662.076-.305-.153-1.288-.475-2.455-1.517-.908-.81-1.52-1.81-1.698-2.115-.179-.305-.019-.47.133-.621.137-.136.305-.356.458-.534.153-.178.204-.305.305-.509.102-.204.051-.381-.025-.534-.076-.153-.689-1.66-.943-2.27-.247-.597-.5-.515-.689-.525-.179-.009-.382-.01-.586-.01-.204 0-.535.076-.815.381-.28.305-1.069 1.042-1.069 2.542 0 1.5 1.095 2.95 1.248 3.153.153.204 2.155 3.29 5.221 4.613.73.314 1.299.502 1.743.644.733.233 1.4.2 1.928.121.588-.088 1.804-.738 2.059-1.45.255-.713.255-1.324.179-1.45-.076-.127-.28-.203-.585-.356z" />
                  </svg>
                  <span>Chatea con nosotros</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column Right (Col 6 to 12): Form Container Block */}
          <div id="contact-form-block" className="lg:col-span-7 bg-white p-8 md:p-12 border border-neutral-200 shadow-md rounded-none">
            
            {submitSuccess ? (
              <div id="form-success-alert" className="text-center py-8 space-y-6 animate-fade-in">
                <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-none border border-emerald-200">
                  <CheckCircle size={32} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-extrabold text-brand-primary uppercase tracking-tight">
                    ¡Solicitud Recibida!
                  </h3>
                  <p className="text-neutral-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Hemos registrado exitosamente su requerimiento de cotización electrónica en nuestro sistema interno de estudios técnicos.
                  </p>
                </div>

                <div className="bg-brand-surface p-6 border-l-4 border-brand-accent max-w-sm mx-auto text-left space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-neutral-500">
                    <span>Ticket ID:</span>
                    <span className="text-brand-primary">{ticketId}</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-neutral-500">
                    <span>Servicio:</span>
                    <span className="text-brand-primary">{formData.serviceType}</span>
                  </div>
                  {formData.budget && (
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-neutral-500">
                      <span>Presupuesto:</span>
                      <span className="text-brand-primary">USD {formData.budget}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-neutral-500 pt-2 border-t border-neutral-200">
                    <span>Estimación SLA:</span>
                    <span className="text-brand-accent">Menor a 24 horas</span>
                  </div>
                </div>

                <button
                  id="form-success-reset"
                  onClick={handleReset}
                  className="bg-brand-primary text-white text-xs font-bold tracking-[0.15em] px-8 py-3.5 uppercase hover:bg-brand-accent hover:text-brand-primary transition-colors cursor-pointer rounded-none"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form id="quote-submission-form" onSubmit={handleSubmit} className="space-y-6">
                
                {/* 2x2 Grid for Simple Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-widest">
                      Nombre completo *
                    </label>
                    <input
                      id="form-input-fullname"
                      type="text"
                      name="fullName"
                      required
                      placeholder="Ej. Juan Pérez"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-300 py-3 text-xs sm:text-sm font-semibold text-brand-primary focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder-neutral-400"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-widest">
                      Correo electrónico *
                    </label>
                    <input
                      id="form-input-email"
                      type="email"
                      name="email"
                      required
                      placeholder="Ej. juan@empresa.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-300 py-3 text-xs sm:text-sm font-semibold text-brand-primary focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder-neutral-400"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-widest">
                      Teléfono *
                    </label>
                    <input
                      id="form-input-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="Ej. +57 300 123 4567"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-300 py-3 text-xs sm:text-sm font-semibold text-brand-primary focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder-neutral-400"
                    />
                  </div>

                  {/* Service Dropdown */}
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-widest">
                      Tipo de Servicio
                    </label>
                    <select
                      id="form-select-servicetype"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-neutral-300 py-3 text-xs sm:text-sm font-semibold text-brand-primary focus:outline-none focus:border-brand-accent transition-colors rounded-none cursor-pointer"
                    >
                      <option value="Consultoría y Diseño">Consultoría y Diseño</option>
                      <option value="Construcción y Ejecución">Construcción y Ejecución</option>
                      <option value="Remodelaciones Residenciales">Remodelaciones</option>
                      <option value="Diseño 3D e Interiores">Modelado 3D</option>
                    </select>
                  </div>
                </div>

                {/* Budget Range Input */}
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-widest">
                    Presupuesto estimado (USD)
                  </label>
                  <input
                    id="form-input-budget"
                    type="text"
                    name="budget"
                    placeholder="Ej. 50,000"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-neutral-300 py-3 text-xs sm:text-sm font-semibold text-brand-primary focus:outline-none focus:border-brand-accent transition-colors rounded-none placeholder-neutral-400"
                  />
                </div>

                {/* Scope Description */}
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] font-extrabold text-neutral-500 uppercase tracking-widest">
                    Describa brevemente su idea...
                  </label>
                  <textarea
                    id="form-textarea-description"
                    name="description"
                    rows={4}
                    placeholder="Escriba los detalles de la obra, requerimientos especiales o ubicación tentativa, etc..."
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-neutral-300 py-3 text-xs sm:text-sm font-semibold text-brand-primary focus:outline-none focus:border-brand-accent transition-colors rounded-none resize-none placeholder-neutral-400"
                  />
                </div>

                {/* Action button */}
                <div id="form-action-container" className="pt-4">
                  <button
                    id="form-submit-button"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-primary text-white text-xs sm:text-sm font-extrabold tracking-[0.15em] py-4 uppercase hover:bg-brand-accent hover:text-brand-primary transition-colors cursor-pointer rounded-none flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-white mr-2" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>PROCESANDO SOLICITUD...</span>
                      </>
                    ) : (
                      <span>ENVIAR SOLICITUD</span>
                    )}
                  </button>
                </div>

              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
