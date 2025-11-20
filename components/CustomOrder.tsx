import React from 'react';
import { MessageCircle, Ruler, Package, Clock } from 'lucide-react';

const CustomOrder: React.FC = () => {
  const steps = [
    { icon: <MessageCircle size={24} />, text: "Me mandas referencia o idea por WhatsApp/IG." },
    { icon: <Ruler size={24} />, text: "Cotizamos y definimos tamaño y colores." },
    { icon: <Package size={24} />, text: "Acordamos entrega o envío seguro." },
  ];

  return (
    <section id="personalizados" className="py-24 bg-white relative overflow-hidden">
      
      {/* ARTISTIC ELEMENT: CUTE YARN BALL & HOOK WATERMARK */}
      <svg className="absolute -right-12 -bottom-12 w-[450px] h-[450px] text-pm-rose-dark pointer-events-none z-0 opacity-[0.12]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Ball of Yarn Body */}
        <circle cx="11" cy="13" r="9" />
        
        {/* Winding Thread Texture */}
        <path d="M2.5 11.5C2.5 11.5 8 6 16 6" />
        <path d="M2.5 14.5C2.5 14.5 8 20 16 20" />
        <path d="M11 4C11 4 6 9 6 13C6 17 11 22 11 22" />
        <path d="M11 4C11 4 16 9 16 13C16 17 11 22 11 22" />

        {/* Crochet Hook Stuck In */}
        <path d="M20 3L14 9" strokeWidth="2" /> 
        <path d="M21 2L20 3" strokeWidth="2" />
        <path d="M19 4L20 5" strokeWidth="1" />
      </svg>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div>
                <span className="text-pm-rose-dark font-bold tracking-wider uppercase text-sm">A tu medida</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-pm-brown mt-2 mb-6">Piezas Personalizadas</h2>
                <p className="text-stone-600 text-lg font-light leading-relaxed">
                ¿Tienes una idea, personaje o regalo especial en mente? Lo tejemos a tu medida, puntada a puntada, cuidando cada pequeño detalle.
                </p>
            </div>
            
            <div className="space-y-6">
              {steps.map((step, idx) => (
                <div key={idx} className="flex items-center gap-6 p-5 bg-white rounded-2xl shadow-sm border border-stone-100 hover:border-pm-rose/30 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-pm-rose-light text-pm-rose-dark grid place-items-center flex-shrink-0 group-hover:bg-pm-rose-dark group-hover:text-white transition-colors">
                    {step.icon}
                  </div>
                  <p className="font-medium text-stone-700 text-lg">{step.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a href="#contacto" className="inline-flex items-center px-10 py-4 rounded-full bg-pm-brown text-white font-semibold hover:bg-stone-800 transition-colors shadow-xl shadow-pm-brown/20">
                Cotizar mi idea
              </a>
            </div>
          </div>

          <div className="relative">
             {/* Background Blob */}
             <div className="absolute inset-0 bg-pm-rose-medium/20 rounded-[3rem] rotate-6 scale-105 -z-10"></div>
             
             <div className="relative bg-white rounded-[2.5rem] p-10 shadow-soft border border-pm-rose/10">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-stone-100">
                    <div className="p-3 bg-pm-cream rounded-xl">
                        <Clock className="text-pm-brown" size={28} />
                    </div>
                    <div>
                        <h3 className="font-bold text-2xl text-stone-800">Tiempos Estimados</h3>
                        <p className="text-stone-500 text-sm">Depende de la complejidad</p>
                    </div>
                </div>
                <div className="space-y-6 text-stone-600">
                    <div className="flex justify-between items-center p-3 hover:bg-pm-cream rounded-xl transition-colors">
                        <span className="font-medium">Piezas Pequeñas</span>
                        <span className="font-bold text-pm-rose-dark bg-pm-rose-light px-4 py-1.5 rounded-lg">3-7 días</span>
                    </div>
                    <div className="flex justify-between items-center p-3 hover:bg-pm-cream rounded-xl transition-colors">
                        <span className="font-medium">Piezas Medianas</span>
                        <span className="font-bold text-pm-rose-dark bg-pm-rose-light px-4 py-1.5 rounded-lg">1-2 semanas</span>
                    </div>
                    <div className="flex justify-between items-center p-3 hover:bg-pm-cream rounded-xl transition-colors">
                        <span className="font-medium">Proyectos Grandes</span>
                        <span className="font-bold text-pm-rose-dark bg-pm-rose-light px-4 py-1.5 rounded-lg">2-4 semanas</span>
                    </div>
                </div>
                <p className="mt-8 text-xs text-stone-400 italic text-center">
                    * Los tiempos pueden variar según la agenda actual.
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomOrder;