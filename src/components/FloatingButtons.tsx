import { useEffect, useState } from "react";

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show buttons with a slight entrance delay for premium feel
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      id="floating-actions-container"
      className={`fixed bottom-6 right-6 z-50 flex flex-col space-y-4 transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-90 pointer-events-none"
      }`}
    >
      {/* Instagram Button */}
      <div className="group relative flex items-center justify-end">
        {/* Tooltip */}
        <span className="absolute right-14 bg-brand-primary text-white text-[10px] font-bold tracking-wider uppercase py-2 px-3 border border-neutral-800 shadow-xl opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap">
          Instagram
        </span>
        <a
          id="floating-btn-instagram"
          href="https://www.instagram.com/trece_arquitectura?igsh=MWFkbHMwYm4zYjZjYw=="
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:shadow-xl hover:shadow-[#dc2743]/20"
          aria-label="Siguenos en Instagram"
        >
          {/* Instagram SVG */}
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>
      </div>

      {/* WhatsApp Button */}
      <div className="group relative flex items-center justify-end">
        {/* Pulsing Backlight */}
        <span className="absolute w-12 h-12 rounded-none bg-[#25D366] opacity-35 animate-ping pointer-events-none" />

        {/* Tooltip */}
        <span className="absolute right-14 bg-brand-primary text-white text-[10px] font-bold tracking-wider uppercase py-2 px-3 border border-neutral-800 shadow-xl opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap">
          WhatsApp
        </span>
        <a
          id="floating-btn-whatsapp"
          href="https://wa.me/3004210734"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 flex items-center justify-center text-white bg-[#25D366] shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer hover:shadow-xl hover:shadow-[#25D366]/20"
          aria-label="Contactar por WhatsApp"
        >
          {/* WhatsApp SVG */}
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.758-3.477c1.648.977 3.254 1.486 4.795 1.488 5.503.003 10.02-4.467 10.023-9.982.002-2.672-1.03-5.184-2.905-7.062C16.85 3.09 14.34 2.059 11.666 2.059c-5.517 0-10.031 4.471-10.034 9.985-.001 1.796.48 3.553 1.39 5.112l-.993 3.63 3.72-.963zm12.386-7.391c-.305-.153-1.804-.891-2.084-.993-.28-.102-.485-.153-.689.153-.204.305-.789.993-.967 1.197-.179.204-.357.229-.662.076-.305-.153-1.288-.475-2.455-1.517-.908-.81-1.52-1.81-1.698-2.115-.179-.305-.019-.47.133-.621.137-.136.305-.356.458-.534.153-.178.204-.305.305-.509.102-.204.051-.381-.025-.534-.076-.153-.689-1.66-.943-2.27-.247-.597-.5-.515-.689-.525-.179-.009-.382-.01-.586-.01-.204 0-.535.076-.815.381-.28.305-1.069 1.042-1.069 2.542 0 1.5 1.095 2.95 1.248 3.153.153.204 2.155 3.29 5.221 4.613.73.314 1.299.502 1.743.644.733.233 1.4.2 1.928.121.588-.088 1.804-.738 2.059-1.45.255-.713.255-1.324.179-1.45-.076-.127-.28-.203-.585-.356z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
