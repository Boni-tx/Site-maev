import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_DATA } from '../data';
import { Sparkles, Maximize2, X, MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'unhas' | 'estetica' | 'spa'>('all');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const filteredItems = filter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === filter);

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex + 1) % filteredItems.length);
  };

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="galeria" className="py-24 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title / Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-maev-rosa-claro/40 text-maev-rosa-choque px-4 py-1.5 rounded-full mb-4">
            <Sparkles size={14} />
            <span className="font-arboria text-[10px] uppercase tracking-wider font-semibold">Inspirações</span>
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Nossa Galeria de Arte & Beleza
          </h2>
          <p className="font-nunito text-gray-600 text-base md:text-lg leading-relaxed">
            Visões reais de nossos alongamentos impecáveis, designs de sobrancelhas transformadores, tratamentos de pele hidratantes e o nosso requintado ambiente.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-12">
          {[
            { id: 'all', label: 'Ver Tudo' },
            { id: 'unhas', label: 'Nail Art & Alongamentos' },
            { id: 'estetica', label: 'Estética Facial' },
            { id: 'spa', label: 'SPA & Espaço' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-5 py-2.5 rounded-full font-arboria text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-maev-rosa-seco text-white shadow-sm'
                  : 'bg-maev-off-white/40 text-gray-600 hover:bg-maev-rosa-claro/25 hover:text-maev-rosa-choque'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid layout with micro-animations */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid rounded-[24px] overflow-hidden border border-maev-rosa-claro/10 shadow-sm relative group cursor-pointer"
                onClick={() => setActiveImageIndex(index)}
              >
                {/* Visual Image */}
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover rounded-[24px] transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Overlaid luxury controls */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="font-arboria text-[10px] uppercase tracking-widest text-maev-dourado font-bold">
                        {item.category === 'unhas' ? 'Nail Design' : item.category === 'estetica' ? 'Estética' : 'SPA & Ritual'}
                      </span>
                      <p className="font-playfair text-white text-base font-medium">
                        {item.alt}
                      </p>
                    </div>
                    <div className="bg-white/20 p-2.5 rounded-full text-white backdrop-blur-md">
                      <Maximize2 size={16} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* FULL-SCREEN PREMIUM LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setActiveImageIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-50"
              aria-label="Fechar"
            >
              <X size={20} />
            </button>

            {/* Previous Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-40"
              aria-label="Anterior"
            >
              <ArrowLeft size={20} />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors z-40"
              aria-label="Próximo"
            >
              <ArrowRight size={20} />
            </button>

            {/* Active Content Body */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="max-w-4xl w-full bg-[#1A1514] rounded-[32px] overflow-hidden border border-white/10 shadow-2xl relative z-30 flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Side: Photo */}
              <div className="md:w-3/5 aspect-square md:aspect-auto md:h-[550px] bg-black relative flex items-center justify-center">
                <img
                  src={filteredItems[activeImageIndex].src}
                  alt={filteredItems[activeImageIndex].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain md:object-cover"
                />
              </div>

              {/* Right Side: Details & Action */}
              <div className="md:w-2/5 p-8 md:p-10 flex flex-col justify-between text-white bg-gradient-to-b from-[#1C1716] to-[#120E0D]">
                <div className="space-y-6">
                  <div className="inline-flex items-center space-x-2 bg-maev-dourado/20 text-maev-dourado px-3.5 py-1 rounded-full text-[10px] font-arboria uppercase tracking-widest font-semibold">
                    <Sparkles size={12} className="mr-1" />
                    Inspiração Maév
                  </div>

                  <h3 className="font-playfair text-2xl md:text-3xl font-bold tracking-tight text-white leading-snug">
                    {filteredItems[activeImageIndex].alt}
                  </h3>

                  <p className="font-nunito text-sm text-gray-300 leading-relaxed">
                    Nossos profissionais utilizam materiais premium e técnicas artísticas refinadas para obter exatamente este resultado, respeitando a sua anatomia e garantindo máxima durabilidade.
                  </p>

                  <div className="border-t border-white/10 pt-6 space-y-3">
                    <div className="flex items-center text-xs text-gray-400 font-arboria uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-maev-rosa-choque mr-2"></span>
                      Especialista: Unidade Erechim & Passo Fundo
                    </div>
                    <div className="flex items-center text-xs text-gray-400 font-arboria uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-maev-dourado mr-2"></span>
                      Duração recomendada: 90 a 120 min
                    </div>
                  </div>
                </div>

                <div className="pt-8 md:pt-0">
                  <a
                    href={`https://wa.me/5554999439326?text=${encodeURIComponent(
                      `Olá Maév! Vi o modelo de inspiração "${filteredItems[activeImageIndex].alt}" na galeria do site e gostaria de agendar um horário para fazer algo semelhante. Como posso prosseguir?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center bg-maev-rosa-choque hover:bg-white text-white hover:text-maev-rosa-choque border border-maev-rosa-choque px-6 py-4 rounded-full font-arboria text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <MessageCircle size={16} className="mr-2" />
                    Quero Esta Inspiração
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
