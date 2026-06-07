import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", actionId: "home" },
    { label: "Us", actionId: "about" },
    { label: "Services", actionId: "services" },
    { label: "Portfolio", actionId: "portfolio" },
    { label: "Contact", actionId: "contact" },
  ];

  const handleNavItemClick = (actionId: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(actionId);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 font-sans ${
        isScrolled
          ? "bg-brand-primary text-white py-4 shadow-md border-b border-white/10"
          : "bg-brand-surface-card/90 text-brand-primary md:bg-brand-surface-card md:text-brand-primary py-5 border-b border-neutral-200"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div
          id="navbar-logo"
          onClick={() => handleNavItemClick("home")}
          className="text-xl font-extrabold tracking-[0.2em] cursor-pointer text-inherit"
        >
          TRECE
        </div>

        {/* Desktop Menu */}
        <div id="navbar-desktop-menu" className="hidden md:flex items-center space-x-10">
          {menuItems.map((item) => (
            <button
              id={`nav-item-${item.actionId}`}
              key={item.label}
              onClick={() => handleNavItemClick(item.actionId)}
              className="text-xs font-bold tracking-[0.1em] uppercase hover:text-brand-accent transition-colors duration-200 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA & Social Buttons Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="https://www.instagram.com/trece_arquitectura?igsh=MWFkbHMwYm4zYjZjYw=="
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 transition-colors duration-250 cursor-pointer hover:text-brand-accent ${
              isScrolled ? "text-white" : "text-brand-primary"
            }`}
            aria-label="Instagram"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
          <a
            href="https://wa.me/3004210734"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 transition-colors duration-250 cursor-pointer hover:text-brand-accent ${
              isScrolled ? "text-white" : "text-brand-primary"
            }`}
            aria-label="WhatsApp"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.758-3.477c1.648.977 3.254 1.486 4.795 1.488 5.503.003 10.02-4.467 10.023-9.982.002-2.672-1.03-5.184-2.905-7.062C16.85 3.09 14.34 2.059 11.666 2.059c-5.517 0-10.031 4.471-10.034 9.985-.001 1.796.48 3.553 1.39 5.112l-.993 3.63 3.72-.963zm12.386-7.391c-.305-.153-1.804-.891-2.084-.993-.28-.102-.485-.153-.689.153-.204.305-.789.993-.967 1.197-.179.204-.357.229-.662.076-.305-.153-1.288-.475-2.455-1.517-.908-.81-1.52-1.81-1.698-2.115-.179-.305-.019-.47.133-.621.137-.136.305-.356.458-.534.153-.178.204-.305.305-.509.102-.204.051-.381-.025-.534-.076-.153-.689-1.66-.943-2.27-.247-.597-.5-.515-.689-.525-.179-.009-.382-.01-.586-.01-.204 0-.535.076-.815.381-.28.305-1.069 1.042-1.069 2.542 0 1.5 1.095 2.95 1.248 3.153.153.204 2.155 3.29 5.221 4.613.73.314 1.299.502 1.743.644.733.233 1.4.2 1.928.121.588-.088 1.804-.738 2.059-1.45.255-.713.255-1.324.179-1.45-.076-.127-.28-.203-.585-.356z" />
            </svg>
          </a>
          <button
            id="nav-get-quote"
            onClick={() => handleNavItemClick("contact")}
            className={`text-xs font-bold tracking-[0.15em] px-6 py-3 transition-colors duration-250 cursor-pointer rounded-none border uppercase ${
              isScrolled
                ? "bg-white text-brand-primary border-white hover:bg-brand-accent hover:border-brand-accent hover:text-brand-primary"
                : "bg-brand-primary text-white border-brand-primary hover:bg-brand-accent hover:border-brand-accent hover:text-brand-primary"
            }`}
          >
            GET QUOTE
          </button>
        </div>

        {/* Mobile Interface Toggle Button */}
        <button
          id="navbar-mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-1 text-inherit cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          id="navbar-mobile-drawer"
          className="absolute top-full left-0 w-full bg-brand-primary text-white flex flex-col py-6 px-8 space-y-4 border-t border-white/10 md:hidden animate-fade-in"
        >
          {menuItems.map((item) => (
            <button
              id={`nav-mobile-item-${item.actionId}`}
              key={item.label}
              onClick={() => handleNavItemClick(item.actionId)}
              className="text-sm font-bold tracking-[0.1em] text-left uppercase py-2 border-b border-white/5 hover:text-brand-accent transition-colors"
            >
              {item.label}
            </button>
          ))}
          {/* Mobile Socials */}
          <div className="flex justify-center space-x-6 py-2">
            <a
              href="https://www.instagram.com/trece_arquitectura?igsh=MWFkbHMwYm4zYjZjYw=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-brand-accent transition-colors p-2"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href="https://wa.me/3004210734"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-brand-accent transition-colors p-2"
              aria-label="WhatsApp"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.458L0 24zm6.758-3.477c1.648.977 3.254 1.486 4.795 1.488 5.503.003 10.02-4.467 10.023-9.982.002-2.672-1.03-5.184-2.905-7.062C16.85 3.09 14.34 2.059 11.666 2.059c-5.517 0-10.031 4.471-10.034 9.985-.001 1.796.48 3.553 1.39 5.112l-.993 3.63 3.72-.963zm12.386-7.391c-.305-.153-1.804-.891-2.084-.993-.28-.102-.485-.153-.689.153-.204.305-.789.993-.967 1.197-.179.204-.357.229-.662.076-.305-.153-1.288-.475-2.455-1.517-.908-.81-1.52-1.81-1.698-2.115-.179-.305-.019-.47.133-.621.137-.136.305-.356.458-.534.153-.178.204-.305.305-.509.102-.204.051-.381-.025-.534-.076-.153-.689-1.66-.943-2.27-.247-.597-.5-.515-.689-.525-.179-.009-.382-.01-.586-.01-.204 0-.535.076-.815.381-.28.305-1.069 1.042-1.069 2.542 0 1.5 1.095 2.95 1.248 3.153.153.204 2.155 3.29 5.221 4.613.73.314 1.299.502 1.743.644.733.233 1.4.2 1.928.121.588-.088 1.804-.738 2.059-1.45.255-.713.255-1.324.179-1.45-.076-.127-.28-.203-.585-.356z" />
              </svg>
            </a>
          </div>
          <button
            id="nav-mobile-get-quote"
            onClick={() => handleNavItemClick("contact")}
            className="w-full text-center text-xs font-bold tracking-[0.15em] py-3 bg-brand-accent text-brand-primary rounded-none font-sans uppercase active:opacity-90"
          >
            GET QUOTE
          </button>
        </div>
      )}
    </nav>
  );
}
