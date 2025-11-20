import React from 'react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Gallery: React.FC = () => {
  // Mock data for gallery images
  const images = [
    "https://picsum.photos/400/400?random=20",
    "https://picsum.photos/400/400?random=21",
    "https://picsum.photos/400/400?random=22",
    "https://picsum.photos/400/400?random=23"
  ];

  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-pm-brown flex items-center justify-center md:justify-start gap-3">
              <Instagram className="text-pm-caramel" />
              Síguenos en Instagram
            </h2>
            <p className="text-stone-600 mt-2">
              Descubre nuestros últimos proyectos y participa en dinámicas.
              <br />
              <span className="font-semibold">@puntomcrochet</span>
            </p>
          </div>
          <a 
            href={SOCIAL_LINKS.instagram}
            target="_blank" 
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-pm-brown text-white font-medium hover:bg-stone-800 transition-colors shadow-lg shadow-pm-brown/20"
          >
            Ver Perfil Completo
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <a 
              key={index}
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-pm-sand/20 block cursor-pointer"
            >
              <img 
                src={src} 
                alt={`Instagram post ${index + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white">
                <div className="flex items-center gap-1 font-bold">
                    <Heart size={20} className="fill-current" />
                    <span>120</span>
                </div>
                <div className="flex items-center gap-1 font-bold">
                    <MessageCircle size={20} className="fill-current" />
                    <span>15</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;