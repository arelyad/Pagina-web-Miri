import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Heart } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efecto de scroll para cambiar el fondo
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#' },
    { label: 'Catálogo', href: '#catalogo' },
    { label: 'Personalizados', href: '#personalizados' },
    { label: 'Asistente IA', href: '#asistente' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-pm-rose/10 py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        {/* Logo Area */}
        <a href="#" className="flex items-center gap-3 group z-50">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${scrolled ? 'bg-pm-rose-light text-pm-rose-dark' : 'bg-white text-pm-rose-dark'}`}>
             <span className="font-serif font-bold text-xl">M</span>
          </div>
          <div className="hidden sm:block">
            <p className={`font-serif font-bold text-xl leading-none tracking-tight transition-colors ${scrolled ? 'text-stone-800' : 'text-stone-800'}`}>
              Punto M
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-pm-rose-dark font-bold">Crochet & Más</p>
          </div>
        </a>

        {/* Desktop Nav - Floating Capsule Style */}
        <nav className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-500 ${
            scrolled 
                ? 'bg-stone-100/50 border-transparent' 
                : 'bg-white/70 backdrop-blur-sm border-white/40 shadow-sm'
        }`}>
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="px-5 py-2 text-sm font-medium text-stone-600 hover:text-pm-rose-dark hover:bg-white rounded-full transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA / Mobile Toggle */}
        <div className="flex items-center gap-3 z-50">
          <a 
            href={SOCIAL_LINKS.instagram}
            target="_blank" 
            rel="noreferrer"
            className={`hidden sm:flex items-center gap-2 text-sm font-medium px-6 py-2.5 rounded-full transition-all duration-300 shadow-lg hover:-translate-y-0.5 ${
                scrolled 
                ? 'bg-pm-rose-dark text-white hover:bg-pm-rose-deep shadow-pm-rose/20' 
                : 'bg-stone-900 text-white hover:bg-stone-800 shadow-stone-900/10'
            }`}
          >
            <Instagram size={18} />
            <span>Instagram</span>
          </a>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-full transition-colors ${
                scrolled || isMenuOpen ? 'text-stone-600 hover:bg-stone-100' : 'text-stone-800 bg-white/50 hover:bg-white'
            }`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-t border-pm-rose/10 shadow-xl py-8 px-6 flex flex-col gap-2 animate-fade-in-down h-screen sm:h-auto">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="flex items-center justify-between text-xl font-serif text-stone-700 py-4 border-b border-stone-50 last:border-0 hover:text-pm-rose-dark hover:pl-2 transition-all duration-300 group"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>{link.label}</span>
              <Heart size={18} className="opacity-0 group-hover:opacity-100 text-pm-rose-dark transition-opacity" />
            </a>
          ))}
          <div className="pt-6">
            <a 
                href={SOCIAL_LINKS.instagram}
                className="w-full flex items-center justify-center gap-2 bg-pm-rose-dark text-white py-4 rounded-2xl font-bold shadow-lg shadow-pm-rose/20"
            >
                <Instagram size={20} />
                Seguir en Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;