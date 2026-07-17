import { motion } from 'motion/react';
import { IMAGES } from '../data';
import { Quote, Sparkles } from 'lucide-react';

export default function About() {
  const acronymItems = [
    {
      letter: 'M',
      word: 'Mulheres',
      description: 'O foco central de nossa inspiração e dedicação cotidiana, celebrando a essência e singularidade feminina.',
    },
    {
      letter: 'A',
      word: 'Atitudes',
      description: 'A coragem de tomar a decisão de cuidar de si, reservando um tempo precioso para cultivar a autoestima.',
    },
    {
      letter: 'E',
      word: 'Edificam',
      description: 'O poder de construir momentos acolhedores e transformar a forma como você se vê e se posiciona no mundo.',
    },
    {
      letter: 'V',
      word: 'Vidas',
      description: 'O impacto profundo de se sentir verdadeiramente renovada, empoderada e pronta para inspirar outras pessoas.',
    },
  ];

  return (
    <section id="sobre" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background elegant grid or textures */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-maev-off-white/20 -skew-x-12 transform origin-top-right pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Vision & Philosophy text */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center space-x-2 bg-maev-rosa-claro/30 text-maev-rosa-choque px-4 py-1.5 rounded-full w-fit mb-6">
              <Sparkles size={14} />
              <span className="font-arboria text-[10px] uppercase tracking-wider font-semibold">Nossa Alma</span>
            </div>

            <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight mb-8">
              O Conceito por trás da <br />
              <span className="text-maev-rosa-choque relative">
                Marca Maév
                <span className="absolute left-0 bottom-1 w-full h-[3px] bg-maev-dourado/40 rounded-full" />
              </span>
            </h2>

            <div className="font-nunito text-gray-600 text-base md:text-lg space-y-6 leading-relaxed">
              <p>
                O conceito da Maév transcende o simples ato de fazer as unhas ou cuidar da pele. É uma representação do luxo em sua essência mais honesta: mostrando o que a mulher tem de melhor.
              </p>
              <p className="font-medium text-gray-800 italic border-l-2 border-maev-dourado pl-4 py-1">
                "Nossa marca simboliza a união de mulheres em prol da edificação e do despertar do propósito feminino. Traços delicados, porém extremamente fortes."
              </p>
              <p>
                Acreditamos que o autocuidado é um ato edificante. Cada detalhe do nosso ambiente, do atendimento caloroso com cafés especiais, à biossegurança cirúrgica, foi minuciosamente desenhado para acolher sua história.
              </p>
            </div>

            {/* Quote Badge with brand signature */}
            <div className="mt-10 flex items-center space-x-4 bg-maev-off-white/40 p-5 rounded-2xl border border-maev-rosa-claro/30 max-w-md">
              <Quote className="text-maev-rosa-choque shrink-0" size={32} />
              <div>
                <p className="font-playfair italic text-sm text-gray-800">
                  "Você não está apenas agendando um serviço, você está escolhendo o seu momento de edificação."
                </p>
                <span className="font-arboria text-[10px] uppercase tracking-widest text-maev-dourado font-bold mt-1.5 block">
                  — Equipe Maév
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Acronym Presentation & Visual Card */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Top title for acronym */}
            <div className="text-center md:text-left mb-10">
              <p className="font-arboria text-[11px] uppercase tracking-[0.25em] text-maev-dourado font-bold mb-1">SIGNIFICADO DE NOSSO NOME</p>
              <p className="font-playfair text-xl md:text-2xl text-gray-800 italic">"Mulheres de Atitudes Edificam Vidas"</p>
            </div>

            {/* Acronym letters grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {acronymItems.map((item, index) => (
                <motion.div
                  key={item.letter}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-maev-off-white/20 hover:bg-white p-6 md:p-8 rounded-3xl border border-maev-rosa-claro/20 hover:border-maev-rosa-choque/30 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col relative overflow-hidden"
                >
                  {/* Backdrop letter visual aid */}
                  <div className="absolute right-4 top-4 font-playfair text-7xl md:text-8xl font-bold text-maev-rosa-choque/5 group-hover:text-maev-rosa-choque/10 transition-colors pointer-events-none select-none">
                    {item.letter}
                  </div>

                  <div className="flex items-center space-x-3 mb-4 relative z-10">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-maev-rosa-choque to-maev-rosa-claro text-white font-playfair text-xl md:text-2xl font-bold flex items-center justify-center shadow-md">
                      {item.letter}
                    </div>
                    <h3 className="font-arboria text-base md:text-lg font-bold text-gray-800 group-hover:text-maev-rosa-choque transition-colors">
                      {item.word}
                    </h3>
                  </div>

                  <p className="font-nunito text-sm text-gray-600 leading-relaxed relative z-10">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Side by side image block */}
            <div className="mt-10 rounded-3xl overflow-hidden shadow-lg aspect-[16/7] border border-maev-rosa-claro/30 relative group">
              <img
                src={IMAGES.interior}
                alt="Ambiente Maév"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <p className="font-playfair text-white text-base md:text-lg font-medium">
                  Atendimento de alto padrão, feito por quem valoriza cada traço seu.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
