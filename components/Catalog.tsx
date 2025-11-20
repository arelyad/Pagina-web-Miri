import React from 'react';
import { CATALOG_ITEMS } from '../constants';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';

const Catalog: React.FC = () => {
  return (
    <section id="catalogo" className="bg-pm-rose-light py-24 relative overflow-hidden">
      {/* ARTISTIC ELEMENT: Crochet Chart Pattern Background - Increased Opacity */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0" 
           style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M5 5 L15 15 M15 5 L5 15' stroke='%236b4a2f' stroke-width='1' stroke-linecap='round'/%3E%3C/svg%3E")`,
               backgroundSize: '30px 30px'
           }}>
      </div>

      {/* Decorative divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10">
         <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
         </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-pm-rose-dark font-bold tracking-wider uppercase text-sm">Nuestras creaciones</span>
            <h2 className="text-4xl font-serif font-bold text-pm-brown">Catálogo Destacado</h2>
          </div>
          <a href="#contacto" className="group flex items-center gap-2 text-sm font-medium text-pm-rose-dark hover:text-pm-brown transition-colors">
            <span>Ver todo en Instagram</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATALOG_ITEMS.map((item) => (
            <article key={item.id} className="group bg-white rounded-[2.5rem] p-3 shadow-sm hover:shadow-soft hover:-translate-y-2 transition-all duration-500">
              <div className="aspect-square rounded-[2rem] overflow-hidden relative">
                <div className="absolute inset-0 bg-pm-brown/0 group-hover:bg-pm-brown/5 transition-colors z-10" />
                <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-pm-brown shadow-sm z-20">
                    {item.category}
                </div>
              </div>
              
              <div className="px-4 py-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl text-stone-800 group-hover:text-pm-rose-dark transition-colors">{item.title}</h3>
                </div>
                <p className="text-sm text-stone-500 line-clamp-2 font-light mb-6">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs text-stone-400 uppercase">Desde</span>
                    <span className="text-lg font-serif font-bold text-pm-brown">${item.priceStart}</span>
                  </div>
                  <a href="#contacto" className="w-12 h-12 rounded-full bg-pm-rose-light text-pm-rose-dark flex items-center justify-center hover:bg-pm-rose-dark hover:text-white transition-all duration-300 group-hover:rotate-12">
                    <ShoppingBag size={20} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalog;