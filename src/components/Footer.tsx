import { useState, FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail("");
    }, 2000);
  };

  return (
    <footer
      id="main-footer"
      className="bg-[#0b0a0a] text-white pt-16 pb-8 border-t border-white/5 font-sans"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* Grayscale Construction Banner image overlay above links in grid */}
        <div className="relative w-full h-[180px] mb-16 overflow-hidden">
          <img
            src="/src/assets/images/trece_crane_1780615051275.png"
            alt="TRECE rascacielos grúa"
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0b0a0a] to-transparent" />
        </div>

        {/* 4-Column Grid */}
        <div id="footer-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-neutral-950">
          
          {/* Col 1: Brand description */}
          <div id="footer-col-brand" className="space-y-4">
            <h4 className="text-sm font-extrabold tracking-[0.2em] text-white">TRECE</h4>
            <p className="text-neutral-400 text-xs leading-relaxed max-w-xs">
              Arquitectura de vanguardia y construcción de alta precisión. Construyendo legados residenciales, corporativos y comerciales desde 2009.
            </p>
          </div>

          {/* Col 2: Legal ties links */}
          <div id="footer-col-links" className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.15em] text-neutral-300 uppercase">ENLACES</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <span className="hover:text-brand-accent transition-colors cursor-pointer block py-1">Política de Privacidad</span>
              </li>
              <li>
                <span className="hover:text-brand-accent transition-colors cursor-pointer block py-1">Términos de Servicio</span>
              </li>
              <li>
                <span className="hover:text-brand-accent transition-colors cursor-pointer block py-1">Carreras / Vacantes</span>
              </li>
              <li>
                <span className="hover:text-brand-accent transition-colors cursor-pointer block py-1">Soporte Técnico</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Social details */}
          <div id="footer-col-social" className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.15em] text-neutral-300 uppercase">SOCIAL</h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent transition-colors block py-1"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/trece_arquitectura?igsh=MWFkbHMwYm4zYjZjYw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent transition-colors block py-1"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/3004210734"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent transition-colors block py-1"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://behance.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-accent transition-colors block py-1"
                >
                  Behance
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Interactive Newsletter subscription feed */}
          <div id="footer-col-newsletter" className="space-y-4">
            <h4 className="text-xs font-bold tracking-[0.15em] text-neutral-300 uppercase">NEWSLETTER</h4>
            
            {subscribed ? (
              <div id="footer-newsletter-success" className="flex items-center space-x-2 text-brand-accent text-xs font-semibold py-2">
                <CheckCircle2 size={16} />
                <span>¡Suscrito con éxito!</span>
              </div>
            ) : (
              <form id="footer-newsletter-form" onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative border-b border-neutral-700 flex items-center">
                  <input
                    id="footer-newsletter-input"
                    type="email"
                    required
                    placeholder="Su correo aquí..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-transparent text-xs text-white py-2 focus:outline-none rounded-none placeholder-neutral-500"
                  />
                  <button
                    id="footer-newsletter-submit"
                    type="submit"
                    className="p-2 text-white hover:text-brand-accent transition-colors cursor-pointer"
                  >
                    <Send size={12} />
                  </button>
                </div>
              </form>
            )}
            <p className="text-[10px] text-neutral-500 leading-normal">
              Suscríbase para recibir mensualmente análisis especializados de tendencias constructivas e inmobiliarias de alta gama.
            </p>
          </div>

        </div>

        {/* Legal copyright footer base line */}
        <div id="footer-copyright-row" className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-neutral-500 space-y-4 md:space-y-0">
          <span>© {new Date().getFullYear()} TRECE Arquitectura y Construcción. All rights reserved.</span>
          <span className="tracking-widest uppercase text-[9px] font-bold text-neutral-600">Precision in Drafting, Rigor in Construction.</span>
        </div>

      </div>
    </footer>
  );
}
