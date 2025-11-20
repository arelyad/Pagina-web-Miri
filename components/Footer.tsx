import React from 'react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-stone-500 text-sm">
            © {year} <span className="font-bold text-stone-700">Punto M</span>. Hecho a mano con ♥.
        </p>
        
        <nav className="flex gap-6 text-sm text-stone-500">
          <a href="#catalogo" className="hover:text-pm-brown transition-colors">Catálogo</a>
          <a href="#personalizados" className="hover:text-pm-brown transition-colors">Personalizados</a>
          <a href="#contacto" className="hover:text-pm-brown transition-colors">Contacto</a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
