import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Phone, Sparkles } from 'lucide-react';
import { IMAGES } from '../data';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre Nós', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <>
      <motion.header
        id="maev-header"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glassmorphism py-3 shadow-lg border-b border-white/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#inicio" className="flex items-center space-x-2 group">
            {!logoError ? (
              <img
                src={IMAGES.logo}
                alt="MAÉV"
                onError={() => setLogoError(true)}
                className="h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex items-center space-x-2">
                <span className="font-playfair text-2xl md:text-3xl font-bold tracking-widest text-maev-rosa-choque transition-colors duration-300 group-hover:text-maev-dourado">
                  MAÉV
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-maev-dourado animate-pulse"></div>
                <span className="hidden sm:inline font-arboria text-[10px] uppercase tracking-[0.25em] text-maev-rosa-seco mt-1">
                  Esmalteria & Estética
                </span>
              </div>
            )}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-arboria text-sm font-medium tracking-wider text-gray-700 hover:text-maev-rosa-choque transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-maev-dourado after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Button & Socials */}
          <div className="hidden md:flex items-center space-x-5">
            <a
              href="https://instagram.com/maevtresvendaserechim"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-maev-rosa-choque transition-colors duration-300"
              aria-label="Instagram Maév"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://wa.me/5554999439326"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-arboria text-xs uppercase tracking-widest font-semibold text-white transition-all duration-300 rounded-full bg-maev-rosa-choque hover:bg-white hover:text-maev-rosa-choque border border-maev-rosa-choque shadow-md hover:shadow-lg active:scale-95 group"
            >
              <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white/20 rotate-12 group-hover:-translate-x-40 ease"></span>
              <Sparkles size={12} className="mr-2 animate-bounce" />
              Agendar Horário
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-maev-rosa-choque transition-colors duration-300"
            aria-label="Alternar Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[60px] z-40 lg:hidden glassmorphism shadow-2xl border-b border-white/20 p-6 flex flex-col space-y-4"
          >
            <div className="flex flex-col space-y-3">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-arboria text-base font-medium tracking-wide text-gray-800 hover:text-maev-rosa-choque py-2 border-b border-gray-100 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4">
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com/maevtresvendaserechim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-maev-rosa-choque p-2 bg-white/50 rounded-full transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://wa.me/5554999439326"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-maev-rosa-choque p-2 bg-white/50 rounded-full transition-colors"
                >
                  <Phone size={20} />
                </a>
              </div>
              <a
                href="https://wa.me/5554999439326"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center bg-maev-rosa-choque text-white font-arboria text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded-full shadow-md active:scale-95"
              >
                Agendar Horário
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
