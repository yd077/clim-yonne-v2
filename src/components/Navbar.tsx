import { Wind, Menu, X, ArrowRight, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40); // slightly more scroll threshold due to banner
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Installation', href: '#services' },
    { name: 'Maintenance', href: '#services' },
    { name: 'Réalisations', href: '#galerie' },
  ];

  return (
    <nav className={`fixed left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'top-0 pt-2 px-2 sm:px-4' : 'top-0 lg:top-[36px] pt-0 px-0'}`}>
      <div className={`mx-auto max-w-7xl transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-xl border border-slate-200/60 shadow-sm rounded-xl sm:rounded-2xl' : 'bg-white border-b border-slate-200 shadow-sm'}`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-700 p-2.5 rounded-xl shadow-sm">
                <Wind className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl text-slate-900 tracking-tight leading-none">Clim'Yonne <span className="text-cyan-600 font-light">Tech</span></span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1 hidden sm:block">Votre expert dans l'Yonne</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-700 hover:text-cyan-600 font-bold transition-colors text-sm uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-md shadow-orange-500/20 uppercase text-sm tracking-wide"
              >
                <Phone className="h-4 w-4" />
                <span>Devis / Urgence</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <a href="#contact" className="mr-4 bg-orange-500 text-white p-2 rounded-lg">
                <Phone className="h-5 w-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-600 hover:text-slate-900 p-2"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 overflow-hidden rounded-b-2xl"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-base font-bold text-slate-700 hover:text-cyan-600 hover:bg-cyan-50 rounded-xl transition-colors uppercase"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 flex items-center justify-between w-full bg-orange-500 text-white px-5 py-3.5 rounded-xl font-bold shadow-md uppercase"
                >
                  <span>Demander un devis</span>
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
