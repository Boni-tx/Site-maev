import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES } from '../data';
import { Sparkles, Calendar, Heart, ShieldCheck, Award } from 'lucide-react';

const words = ["Talento", "Cuidado", "Luxo", "Design", "Acolhimento"];

interface FloatingElementProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
  rotateOffset?: number;
  className?: string;
}

// Sub-componente para o efeito de gravidade zero (antigravidade)
function FloatingElement({
  children,
  delay = 0,
  duration = 6,
  yOffset = 20,
  xOffset = 8,
  rotateOffset = 3,
  className = '',
}: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [0, -yOffset, 0, yOffset, 0],
        x: [0, xOffset, -xOffset / 2, xOffset, 0],
        rotate: [0, rotateOffset, -rotateOffset, rotateOffset / 2, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: delay,
      }}
      className={`absolute ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500); // 2.5s conforme escopo
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-gradient-to-b from-maev-off-white via-white to-maev-rosa-claro/10"
    >
      {/* Background visual complex textures */}
      <div className="absolute inset-0 z-0 opacity-15 mix-blend-overlay pointer-events-none">
        <img
          src={IMAGES.hero}
          alt="Maév Luxury Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Decorative luxury glowing shapes */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-maev-rosa-choque/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-80 h-80 rounded-full bg-maev-dourado/10 blur-3xl pointer-events-none" />

      {/* ELEMENTOS FLUTUANTES ("ANTIGRAVIDADE") */}
      {/* Floating Card 1: Customer rating / luxury star card */}
      <FloatingElement
        delay={0}
        duration={7.5}
        yOffset={25}
        xOffset={12}
        rotateOffset={4}
        className="top-36 left-[8%] z-10 hidden lg:block"
      >
        <div className="glassmorphism p-4 rounded-2xl shadow-xl border border-white/40 flex items-center space-x-3 max-w-xs">
          <div className="bg-maev-dourado/20 p-2.5 rounded-full text-maev-dourado flex items-center justify-center">
            <Award size={20} />
          </div>
          <div>
            <div className="flex text-maev-dourado space-x-0.5">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-xs">★</span>
              ))}
            </div>
            <p className="font-arboria text-[10px] uppercase tracking-wider text-gray-500 mt-0.5">Experiência</p>
            <p className="font-playfair text-sm font-semibold text-gray-800">5 Estrelas no Google</p>
          </div>
        </div>
      </FloatingElement>

      {/* Floating Card 2: Luxury Nail highlight photo */}
      <FloatingElement
        delay={1.8}
        duration={8.2}
        yOffset={30}
        xOffset={-10}
        rotateOffset={-3}
        className="bottom-36 left-[12%] z-10 hidden xl:block"
      >
        <div className="glassmorphism p-2 rounded-2xl shadow-2xl border border-white/50 max-w-[200px]">
          <div className="overflow-hidden rounded-xl aspect-square mb-2.5 border border-maev-rosa-claro/50">
            <img
              src={IMAGES.nails}
              alt="Nail Art Premium"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="px-2 pb-1.5 text-center">
            <span className="font-arboria text-[9px] uppercase tracking-widest text-maev-rosa-choque font-bold">Nail Design</span>
            <p className="font-playfair text-xs font-semibold text-gray-800 mt-0.5">Alongamento em Fibra</p>
          </div>
        </div>
      </FloatingElement>

      {/* Floating Card 3: Spa Highlight */}
      <FloatingElement
        delay={0.8}
        duration={6.8}
        yOffset={20}
        xOffset={15}
        rotateOffset={3}
        className="top-28 right-[10%] z-10 hidden lg:block"
      >
        <div className="glassmorphism p-2 rounded-2xl shadow-2xl border border-white/50 max-w-[190px]">
          <div className="overflow-hidden rounded-xl aspect-[4/3] mb-2.5 border border-maev-rosa-claro/50">
            <img
              src={IMAGES.spa}
              alt="Estética Facial Maév"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="px-2 pb-1.5 text-center">
            <span className="font-arboria text-[9px] uppercase tracking-widest text-maev-dourado font-bold">Facial & Spa</span>
            <p className="font-playfair text-xs font-semibold text-gray-800 mt-0.5">Protocolo Hidra Lips</p>
          </div>
        </div>
      </FloatingElement>

      {/* Floating Card 4: Safety & Care Badge */}
      <FloatingElement
        delay={2.4}
        duration={9.0}
        yOffset={35}
        xOffset={-12}
        rotateOffset={-4}
        className="bottom-40 right-[8%] z-10 hidden lg:block"
      >
        <div className="glassmorphism-dark p-4 rounded-2xl shadow-xl border border-white/20 flex items-center space-x-3 max-w-xs">
          <div className="bg-maev-rosa-choque/20 p-2.5 rounded-full text-maev-rosa-choque flex items-center justify-center">
            <ShieldCheck size={20} />
          </div>
          <div>
            <p className="font-arboria text-[9px] uppercase tracking-wider text-maev-rosa-seco">Biossegurança</p>
            <p className="font-playfair text-sm font-semibold text-gray-800">Materiais 100% Esterilizados</p>
          </div>
        </div>
      </FloatingElement>

      {/* Floating Gold Leaf/Sparks icons */}
      <FloatingElement delay={1.2} duration={5.5} yOffset={15} xOffset={8} rotateOffset={15} className="top-1/3 left-1/3 text-maev-dourado/60 hidden md:block">
        <Sparkles size={24} />
      </FloatingElement>
      <FloatingElement delay={3.1} duration={7.0} yOffset={25} xOffset={-8} rotateOffset={-25} className="bottom-1/3 right-1/3 text-maev-rosa-choque/60 hidden md:block">
        <Heart size={20} />
      </FloatingElement>

      {/* MAIN HERO CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 text-center flex flex-col items-center">
        {/* Top chic capsule badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 bg-white/70 border border-maev-rosa-choque/20 px-5 py-2 rounded-full shadow-sm mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-maev-rosa-choque"></span>
          <span className="font-arboria text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-gray-700">
            ESMALTERIA & ESTÉTICA FACIAL HIGHLIGHT
          </span>
        </motion.div>

        {/* Rotativo Dinâmico Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair tracking-tight text-gray-900 leading-[1.15] max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="block mb-2"
          >
            Empoderando mulheres
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="block md:inline"
          >
            através do nosso{' '}
          </motion.span>
          
          {/* Dynamic rotating word container */}
          <span className="relative inline-block w-full md:w-[320px] text-center md:text-left h-[50px] md:h-[80px] align-middle mt-2 md:mt-0">
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 25, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -25, filter: 'blur(5px)' }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="absolute inset-0 md:left-0 text-maev-dourado font-bold"
              >
                {words[index]}.
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-nunito text-base md:text-xl text-gray-600 max-w-2xl mx-auto mt-8 md:mt-6 leading-relaxed"
        >
          O refúgio de beleza em Erechim e Passo Fundo onde o alto luxo, a sofisticação e o bem-estar caminham em perfeita sintonia para realçar quem você realmente é.
        </motion.p>

        {/* CTA Button Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mt-10 w-full px-4 sm:px-0"
        >
          <a
            href="https://wa.me/5554999439326"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-maev-rosa-choque text-white font-arboria text-sm font-semibold uppercase tracking-widest px-8 py-4 rounded-full shadow-lg hover:bg-white hover:text-maev-rosa-choque border border-maev-rosa-choque transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 hover:shadow-xl active:scale-95 group"
          >
            <Calendar size={16} className="mr-2.5 group-hover:rotate-12 transition-transform" />
            Agendar Experiência
          </a>
          <a
            href="#servicos"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-white/80 backdrop-blur-sm text-gray-800 font-arboria text-sm font-semibold uppercase tracking-widest px-8 py-4 rounded-full shadow-sm hover:bg-maev-rosa-claro/30 border border-gray-200 hover:border-maev-rosa-choque/30 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:scale-95"
          >
            Descobrir Menu
          </a>
        </motion.div>

        {/* Quick features bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="grid grid-cols-3 gap-6 md:gap-12 border-t border-gray-200/60 pt-10 mt-16 w-full max-w-3xl"
        >
          <div className="text-center">
            <h3 className="font-playfair text-xl md:text-3xl font-bold text-gray-800">10k+</h3>
            <p className="font-arboria text-[9px] md:text-xs uppercase tracking-widest text-gray-500 mt-1">Mulheres Edificadas</p>
          </div>
          <div className="text-center border-x border-gray-200/60 px-4">
            <h3 className="font-playfair text-xl md:text-3xl font-bold text-gray-800">50+</h3>
            <p className="font-arboria text-[9px] md:text-xs uppercase tracking-widest text-gray-500 mt-1">Especialidades Luxo</p>
          </div>
          <div className="text-center">
            <h3 className="font-playfair text-xl md:text-3xl font-bold text-gray-800">100%</h3>
            <p className="font-arboria text-[9px] md:text-xs uppercase tracking-widest text-gray-500 mt-1">Biosseguro</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
