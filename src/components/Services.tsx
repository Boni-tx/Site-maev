import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data';
import { Clock, Check, Sparkles, MessageCircle, Info } from 'lucide-react';

export default function Services() {
  const [activeTab, setActiveTab] = useState(SERVICES_DATA[0].id);

  const currentCategory = SERVICES_DATA.find((cat) => cat.id === activeTab) || SERVICES_DATA[0];

  const addons = [
    { name: 'Pedrarias & Joias de Unha', price: 'A partir de R$ 5 / unha', desc: 'Cristais e pérolas selecionados aplicados com adesivo de alta fixação.' },
    { name: 'Arte Livre (Nail Art)', price: 'A partir de R$ 15', desc: 'Desenhos manuais exclusivos feitos à mão livre pela nossa nail designer.' },
    { name: 'Esmaltação Francesinha', price: '+ R$ 10', desc: 'O traço clássico impecável com esmalte tradicional ou gel.' },
    { name: 'Remoção de Alongamento', price: 'R$ 40', desc: 'Retirada segura e saudável com brocas de cerâmica e hidratação.' },
  ];

  return (
    <section id="servicos" className="py-24 md:py-32 bg-maev-off-white/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header section */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center space-x-2 bg-maev-rosa-claro/40 text-maev-rosa-choque px-4 py-1.5 rounded-full mb-4">
            <Sparkles size={14} />
            <span className="font-arboria text-[10px] uppercase tracking-wider font-semibold">Nosso Menu</span>
          </div>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Menu de Serviços & Rituais
          </h2>
          <p className="font-nunito text-gray-600 text-base md:text-lg leading-relaxed">
            Selecione uma categoria abaixo para explorar nossos rituais de beleza, técnicas de alongamento de unhas e tratamentos de estética facial avançada.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-12 max-w-4xl mx-auto">
          {SERVICES_DATA.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-5 py-3 md:px-7 md:py-4 rounded-full font-arboria text-xs md:text-sm font-semibold tracking-wider uppercase transition-all duration-300 relative ${
                activeTab === category.id
                  ? 'bg-maev-rosa-choque text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-maev-rosa-choque/40 hover:text-maev-rosa-choque'
              }`}
            >
              {category.title}
              {activeTab === category.id && (
                <motion.div
                  layoutId="activeTabOutline"
                  className="absolute inset-0 rounded-full border-2 border-maev-dourado/40"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Category Description */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="font-playfair italic text-gray-500 text-sm md:text-base">
            "{currentCategory.description}"
          </p>
        </div>

        {/* Services List with Animations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Main Service List */}
          <div className="bg-white p-6 md:p-10 rounded-[32px] border border-maev-rosa-claro/20 shadow-xl relative overflow-hidden">
            
            {/* Top decorative circle */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-maev-rosa-choque/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <h3 className="font-playfair text-xl md:text-2xl font-bold text-gray-800 mb-8 flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-maev-dourado mr-3"></span>
                Rituais Selecionados
              </h3>

              <div className="space-y-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-6"
                  >
                    {currentCategory.items.map((service) => {
                      const whatsappText = encodeURIComponent(
                        `Olá Maév! Gostaria de agendar o serviço "${service.name}" (${service.price || 'Preço sob consulta'}) da categoria "${currentCategory.title}". Qual é a próxima data disponível?`
                      );

                      return (
                        <div
                          key={service.id}
                          className="group border-b border-gray-100 pb-6 last:border-0 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="space-y-1.5 max-w-lg">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-arboria text-base font-bold text-gray-800 group-hover:text-maev-rosa-choque transition-colors">
                                {service.name}
                              </h4>
                              {service.duration && (
                                <span className="inline-flex items-center font-arboria text-[10px] text-gray-400 font-medium bg-gray-50 px-2 py-0.5 rounded-full">
                                  <Clock size={10} className="mr-1" />
                                  {service.duration}
                                </span>
                              )}
                            </div>
                            {service.description && (
                              <p className="font-nunito text-sm text-gray-500 leading-relaxed">
                                {service.description}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between md:justify-end space-x-6 shrink-0 pt-2 md:pt-0">
                            {service.price && (
                              <div className="text-right">
                                <span className="font-arboria text-xs uppercase tracking-wider text-gray-400 block">Investimento</span>
                                <span className="font-playfair text-lg md:text-xl font-bold text-maev-dourado">
                                  {service.price}
                                </span>
                              </div>
                            )}
                            <a
                              href={`https://wa.me/5554999439326?text=${whatsappText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center p-2.5 bg-maev-off-white/50 hover:bg-maev-rosa-choque text-gray-700 hover:text-white rounded-full transition-all duration-300 shadow-sm hover:shadow-md"
                              title="Agendar pelo WhatsApp"
                            >
                              <MessageCircle size={16} />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Side Column: Customizations & Addons (Crucial for high luxury detailing) */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-maev-rosa-seco to-maev-rosa-seco/80 p-8 md:p-10 rounded-[32px] text-white shadow-xl relative overflow-hidden border border-white/10">
              <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center space-x-2 bg-white/20 text-white px-3 py-1 rounded-full text-[10px] font-arboria uppercase tracking-wider mb-6">
                  <Info size={12} />
                  <span>Personalizações</span>
                </div>

                <h3 className="font-playfair text-xl md:text-2xl font-semibold mb-6">
                  Adicionais & Nail Art
                </h3>

                <div className="space-y-6">
                  {addons.map((addon, i) => (
                    <div key={i} className="flex justify-between items-start border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <div className="space-y-1">
                        <p className="font-arboria text-sm font-bold text-white tracking-wide">{addon.name}</p>
                        <p className="font-nunito text-xs text-white/70 leading-relaxed">{addon.desc}</p>
                      </div>
                      <span className="font-playfair text-sm font-semibold text-maev-dourado bg-white/10 px-3 py-1 rounded-lg shrink-0">
                        {addon.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Premium Guarantee card */}
            <div className="bg-white p-8 rounded-[32px] border border-maev-rosa-claro/20 shadow-md flex items-start space-x-4">
              <div className="bg-maev-dourado/10 p-3 rounded-2xl text-maev-dourado shrink-0">
                <Check size={24} className="stroke-[3]" />
              </div>
              <div className="space-y-1">
                <h4 className="font-arboria text-sm font-bold text-gray-800 uppercase tracking-wider">Compromisso Maév de Qualidade</h4>
                <p className="font-nunito text-sm text-gray-500 leading-relaxed">
                  Trabalhamos exclusivamente com marcas importadas e nacionais de renome, biossegurança rigorosa com autoclave hospitalar e equipe em constante atualização de tendências de luxo internacionais.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
