import React, { useState } from 'react';
import { generateGiftSuggestion } from '../services/geminiService';
import { GiftOccasion } from '../types';
import { Sparkles, Send, Loader2, Gift } from 'lucide-react';

const AiAssistant: React.FC = () => {
  const [occasion, setOccasion] = useState<GiftOccasion>(GiftOccasion.BIRTHDAY);
  const [details, setDetails] = useState('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuggestion(null);
    
    const result = await generateGiftSuggestion(occasion, details);
    setSuggestion(result);
    setLoading(false);
  };

  return (
    <section id="asistente" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Gradient Background Card */}
        <div className="bg-gradient-to-br from-pm-rose-dark to-pm-brown rounded-[3rem] overflow-hidden shadow-2xl relative text-white">
            
            {/* Abstract Patterns on Card */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-pm-rose/30 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

            <div className="relative z-10 p-10 md:p-16 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/20 text-xs font-bold tracking-wide text-white shadow-sm">
                        <Sparkles size={14} />
                        <span>ASISTENTE IA</span>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
                            ¿Buscas el regalo perfecto?
                        </h2>
                        <p className="text-white/90 font-light text-lg">
                            Cuéntale a nuestro asistente IA la ocasión y te sugeriremos la pieza de crochet ideal.
                        </p>
                    </div>
                </div>

                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] shadow-lg">
                    {!suggestion ? (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">Ocasión</label>
                                <div className="relative">
                                    <select 
                                        value={occasion}
                                        onChange={(e) => setOccasion(e.target.value as GiftOccasion)}
                                        className="w-full appearance-none bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 text-white option:text-black font-medium"
                                    >
                                        {Object.values(GiftOccasion).map(occ => (
                                            <option key={occ} value={occ} className="text-stone-900">{occ}</option>
                                        ))}
                                    </select>
                                    {/* Custom arrow if needed, native is fine for now */}
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-white/80 mb-2">Detalles / Gustos</label>
                                <textarea 
                                    value={details}
                                    onChange={(e) => setDetails(e.target.value)}
                                    placeholder="Ej: Le gustan los colores pastel, es para una bebé recién nacida..."
                                    className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 min-h-[100px] text-white placeholder:text-white/40 resize-none"
                                    required
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={loading || !details}
                                className="w-full bg-white text-pm-rose-dark font-bold py-4 rounded-xl hover:bg-pm-rose-light transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                            >
                                {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                                {loading ? 'Pensando...' : 'Sugerir Regalo'}
                            </button>
                        </form>
                    ) : (
                        <div className="h-full flex flex-col animate-fade-in">
                            <div className="flex items-center gap-2 mb-6 text-white/80">
                                <Gift size={20} />
                                <h3 className="font-bold uppercase text-sm tracking-wider">Sugerencia Personalizada</h3>
                            </div>
                            <p className="text-xl leading-relaxed font-serif italic text-white flex-grow">
                                "{suggestion}"
                            </p>
                            <button 
                                onClick={() => setSuggestion(null)}
                                className="mt-8 w-full border border-white/40 text-white py-3 rounded-xl hover:bg-white/10 text-sm font-medium transition-colors"
                            >
                                Consultar otra idea
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AiAssistant;