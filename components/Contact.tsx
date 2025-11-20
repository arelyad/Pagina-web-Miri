import React, { useState, useRef } from 'react';
import { Send, Instagram, Phone, Upload, X, Image as ImageIcon } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Simple validation
    if (file.type.startsWith('image/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      alert("Por favor sube solamente archivos de imagen.");
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <section id="contacto" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-pm-cream -z-10 skew-y-2 origin-top-left opacity-50"></div>

        {/* ARTISTIC ELEMENT: Giant Crochet Hook Watermark (Silueta Ganchillo Real) */}
        <svg className="absolute -left-10 top-20 w-[600px] h-[600px] text-pm-rose-dark pointer-events-none -rotate-12 opacity-10 z-0" viewBox="0 0 512 512" fill="currentColor">
            <path d="M435.9 65.4l-58.2-58.2c-12.5-12.5-32.8-12.5-45.3 0l-26 26c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l26 26L125.7 311.1l-32 32L45.5 391.4c-12.5 12.5-12.5 32.8 0 45.3l26 26c12.5 12.5 32.8 12.5 45.3 0l48.2-48.2 32-32 206.7-206.7 26 26c6 6 14.1 9.4 22.6 9.4s16.6-3.4 22.6-9.4l26-26c12.5-12.5 12.5-32.8 0-45.3L435.9 65.4zM159.4 418.1l-26-26 48.2-48.2 26 26-48.2 48.2z"/>
            <path d="M95.7 363.4L67.4 391.7c-4.6-3.4-9.7-6.1-15.2-7.7-13.2-3.8-27.3-1-38.6 6.9-1.6 1.1-2.4 3-2.1 4.9.3 1.9 1.7 3.5 3.6 3.9 10.1 2.3 20.7.1 29.2-6l33.9-33.9c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z" opacity="0.6"/>
        </svg>
        
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-10 pt-8">
            <div>
                <span className="text-pm-rose-dark font-bold tracking-wider uppercase text-sm">Hablemos</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-pm-brown mt-2 mb-6">¿Tienes una idea especial?</h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                Me encanta escuchar nuevas propuestas. Escríbeme para cotizar ese amigurumi soñado o ese regalo perfecto para baby shower.
                </p>
            </div>

            <div className="space-y-5">
              <a 
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm hover:shadow-soft border border-stone-100 group transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone size={28} />
                </div>
                <div>
                    <p className="font-bold text-xl text-stone-800 group-hover:text-green-700 transition-colors">WhatsApp</p>
                    <p className="text-stone-500">Respuesta rápida y directa</p>
                </div>
              </a>

              <a 
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm hover:shadow-soft border border-stone-100 group transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-pm-rose-light text-pm-rose-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Instagram size={28} />
                </div>
                <div>
                    <p className="font-bold text-xl text-stone-800 group-hover:text-pm-rose-dark transition-colors">Instagram</p>
                    <p className="text-stone-500">Sígueme en @puntomcrochet</p>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-pm-rose-light rounded-[3rem] p-8 md:p-12 shadow-lg relative">
             {/* Decorative element */}
             <div className="absolute -top-4 -right-4 w-24 h-24 bg-pm-rose rounded-full blur-2xl opacity-40 pointer-events-none"></div>

            <form className="space-y-5 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="mb-6">
                    <p className="font-serif font-bold text-2xl text-pm-brown">Envíame un mensajito</p>
                </div>
                
                <div className="space-y-4">
                    <input 
                        className="w-full bg-white border-0 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-pm-rose text-stone-800 placeholder:text-stone-400 shadow-sm" 
                        placeholder="Tu nombre" 
                    />
                    <input 
                        className="w-full bg-white border-0 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-pm-rose text-stone-800 placeholder:text-stone-400 shadow-sm" 
                        placeholder="WhatsApp o Email de contacto" 
                    />
                    <textarea 
                        className="w-full bg-white border-0 rounded-2xl px-6 py-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-pm-rose text-stone-800 placeholder:text-stone-400 shadow-sm resize-none" 
                        placeholder="Cuéntame, ¿qué te gustaría tejer hoy?..."
                    ></textarea>

                    {/* Image Upload Section */}
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-pm-brown ml-2">Imagen de referencia (Opcional)</label>
                        
                        {!previewUrl ? (
                          <div 
                            className={`relative w-full h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                              dragActive 
                                ? 'border-pm-rose-dark bg-pm-rose/10' 
                                : 'border-white/60 hover:border-pm-rose bg-white/50 hover:bg-white/80'
                            }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={onButtonClick}
                          >
                            <input
                              ref={inputRef}
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={handleChange}
                            />
                            <div className="flex flex-col items-center text-stone-400 pointer-events-none">
                                <Upload size={24} className="mb-2 text-pm-rose-dark" />
                                <p className="text-sm font-medium">
                                    <span className="text-pm-rose-dark underline">Sube una foto</span> o arrástrala aquí
                                </p>
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full h-48 rounded-2xl overflow-hidden group shadow-sm bg-white">
                            <img 
                              src={previewUrl} 
                              alt="Preview" 
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                  type="button"
                                  onClick={removeFile}
                                  className="bg-white text-pm-rose-deep px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                                >
                                  <X size={16} />
                                  Quitar foto
                                </button>
                            </div>
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-stone-600 flex items-center gap-1">
                                <ImageIcon size={12} />
                                {selectedFile?.name.substring(0, 20)}...
                            </div>
                          </div>
                        )}
                    </div>
                </div>
                
                <button type="submit" className="w-full px-8 py-5 rounded-2xl bg-pm-rose-dark text-white font-bold text-lg hover:bg-pm-rose-deep transition-colors flex items-center justify-center gap-3 shadow-lg shadow-pm-rose/30">
                    <Send size={20} />
                    Enviar Mensaje
                </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;