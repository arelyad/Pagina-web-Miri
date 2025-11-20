import React from 'react';
import { ArrowRight, Heart, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pm-rose-light via-white to-white">
        {/* Background decorative blobs - Layer 0 */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-pm-rose/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-pm-rose-medium/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        {/* ARTISTIC ELEMENT: The Infinite Thread - Layer 1 (Visible) */}
        <svg className="absolute top-20 left-0 w-full h-full pointer-events-none opacity-80" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ zIndex: 0 }}>
            <path d="M-100 100 C 200 100, 400 300, 600 200 C 800 100, 900 400, 1200 350 C 1400 320, 1500 500, 1600 600" stroke="#b57b7b" strokeWidth="2" strokeDasharray="12 12" className="animate-pulse" />
            <path d="M-100 120 C 150 120, 350 350, 650 250 C 850 150, 950 450, 1250 400" stroke="#e0d4c6" strokeWidth="4" />
        </svg>

      <div className="max-w-6xl mx-auto px-4 pt-32 pb-20 md:pt-40 md:pb-32 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div className="space-y-8 md:pr-8 animate-fade-in-up relative">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-pm-rose-dark bg-pm-rose-light px-4 py-2 rounded-full border border-pm-rose/20">
            <Heart size={12} className="fill-current" />
            Hecho a mano con amor
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-pm-brown tracking-tight">
            Magia tejida en <span className="text-pm-rose-dark font-serif italic">hilos</span>.
          </h1>
          
          <p className="text-lg text-stone-600 leading-relaxed max-w-lg font-light">
            Creamos amigurumis soñados, kits para bebé y detalles personalizados que roban corazones. Cada puntada cuenta una historia única.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#catalogo" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-pm-rose-dark text-white font-medium hover:bg-pm-rose-deep transition-all hover:-translate-y-1 shadow-lg shadow-pm-rose-dark/30">
              Ver catálogo
              <ArrowRight size={18} />
            </a>
            <a href="#personalizados" className="px-8 py-4 rounded-full bg-white text-pm-rose-dark border border-pm-rose/30 font-medium hover:bg-pm-rose-light transition-colors shadow-sm">
              Cotizar idea
            </a>
          </div>

          <div className="flex items-center gap-8 pt-6 border-t border-pm-rose/10 mt-8 w-fit pr-12">
            <div className="flex flex-col">
                <span className="font-serif text-3xl text-pm-brown">50+</span>
                <span className="text-xs text-stone-500 uppercase tracking-wider">Diseños Unicos</span>
            </div>
            <div className="w-px h-10 bg-pm-rose/20"></div>
            <div className="flex flex-col">
                <span className="font-serif text-3xl text-pm-brown">100%</span>
                <span className="text-xs text-stone-500 uppercase tracking-wider">Artesanal</span>
            </div>
          </div>
        </div>

        <div className="relative group animate-fade-in">
          {/* Abstract artistic background shapes for image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-pm-rose-medium/30 rounded-full blur-2xl -z-10" />
          
          <div className="relative z-10 rotate-3 hover:rotate-0 transition-all duration-700 ease-out">
            <div className="rounded-[3rem] overflow-hidden shadow-soft bg-white p-3">
                <div className="rounded-[2.5rem] overflow-hidden aspect-[4/5] md:aspect-square relative">
                    <img 
                        src="https://picsum.photos/800/1000?random=50" 
                        alt="Punto M Crochet Amigurumi" 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                    />
                    {/* Floating Badge */}
                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur text-pm-rose-dark px-4 py-2 rounded-full text-sm font-bold shadow-sm">
                        🌸 Nueva Colección
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;