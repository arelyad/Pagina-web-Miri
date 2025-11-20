import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-pm-cream rounded-[3rem] p-8 md:p-16 grid md:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 md:order-1">
                <div className="absolute inset-0 border-2 border-pm-brown/20 rounded-[2rem] translate-x-4 translate-y-4"></div>
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-white shadow-md relative">
                    <img 
                        src="https://picsum.photos/600/450?grayscale&blur=2" 
                        alt="Taller de crochet" 
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
            
            <div className="space-y-6 order-1 md:order-2">
                <h2 className="text-3xl font-bold text-pm-brown">Sobre Mí</h2>
                <div className="h-1 w-20 bg-pm-caramel rounded-full"></div>
                <p className="text-stone-700 leading-relaxed text-lg">
                    Tejiendo desde muy pequeña 🧶. <strong>Punto M</strong> nació para transformar hilos en piezas que acompañan momentos importantes.
                </p>
                <p className="text-stone-600 leading-relaxed">
                    Me encanta crear con paciencia, cuidando cada detalle para que recibas algo único. No es solo un producto, es tiempo, dedicación y mucho cariño envuelto para ti.
                </p>
                <div className="pt-4">
                    <a href="https://www.instagram.com/puntomcrochet/" target="_blank" rel="noreferrer" className="inline-block px-6 py-3 bg-white rounded-full text-stone-800 font-medium shadow-sm hover:shadow hover:text-pm-brown transition-all">
                        Sígueme en Instagram
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
