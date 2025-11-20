import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16 space-y-3">
            <h2 className="text-4xl font-serif font-bold text-pm-brown">Voces Felices</h2>
            <div className="w-16 h-1 bg-pm-rose mx-auto rounded-full"></div>
            <p className="text-stone-500">El corazón de Punto M son ustedes</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <figure key={review.id} className="bg-pm-rose-light rounded-[2rem] p-8 relative hover:translate-y-1 transition-transform duration-300">
              <Quote className="absolute top-8 right-8 text-pm-rose fill-current w-10 h-10 opacity-30" />
              <div className="flex flex-col h-full justify-between space-y-6">
                <p className="text-stone-700 italic leading-relaxed text-lg relative z-10 font-serif">
                    "{review.text}"
                </p>
                <figcaption className="flex items-center gap-4 pt-4 border-t border-pm-rose/20">
                    <div className="w-10 h-10 rounded-full bg-pm-rose-dark text-white flex items-center justify-center font-bold text-sm shadow-md">
                        {review.author.charAt(0)}
                    </div>
                    <div>
                        <span className="block text-sm font-bold text-stone-900">{review.author}</span>
                        <span className="block text-xs text-pm-rose-dark">Cliente Verificado</span>
                    </div>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;