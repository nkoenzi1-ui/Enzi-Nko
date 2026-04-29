import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    const observerOptions = {
      rootMargin: '-100px 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const id = item.href.replace('#', '');
      if (id) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-2 md:py-3' : 'py-4 md:py-6'}`}>
      <div className={`max-w-7xl mx-auto px-4 md:px-6 xl:px-8 py-2 md:py-3.5 rounded-2xl flex justify-between items-center transition-all duration-500 ${isScrolled ? 'bg-black/40 backdrop-blur-2xl border border-white/10 shadow-2xl mx-4 md:mx-auto' : 'bg-transparent'}`}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group shrink-0">
          <div className="w-8 h-8 md:w-9 md:h-9 bg-gradient-to-tr from-primary to-secondary rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-transform duration-300 group-hover:scale-110 flex items-center justify-center">
             <span className="text-white font-black text-sm">D</span>
          </div>
          <span className="font-display font-black text-xl md:text-2xl tracking-tighter uppercase whitespace-nowrap text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.2)]">
            DOS<span className="text-primary italic">TUC</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a 
                key={item.label} 
                href={item.href} 
                className={`font-display text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.15em] xl:tracking-[0.2em] transition-all duration-300 relative group whitespace-nowrap py-2 px-2 rounded-lg ${isActive ? 'text-white' : 'text-white/50 hover:text-white'}`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 bg-primary rounded-full transition-all duration-300 ${isActive ? 'w-4 opacity-100 shadow-[0_0_8px_rgba(168,85,247,0.6)]' : 'w-0 opacity-0 group-hover:w-2 group-hover:opacity-50'}`} />
              </a>
            );
          })}
          <Link 
            to="/cabinet"
            className="px-5 xl:px-6 py-2.5 bg-white text-black font-bold text-[10px] xl:text-xs uppercase rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95 whitespace-nowrap ml-2 shadow-lg hover:shadow-primary/30"
          >
            Кабинет
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          <Link 
            to="/cabinet"
            className="hidden sm:block px-4 py-2 bg-primary text-white font-bold text-[10px] uppercase rounded-lg active:scale-95 transition-all"
          >
             Кабинет
          </Link>
          <button 
            className="p-2 text-white bg-white/5 rounded-xl border border-white/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="lg:hidden absolute top-full left-4 right-4 bg-dark/95 backdrop-blur-3xl border border-white/10 mt-4 rounded-3xl py-8 px-8 flex flex-col gap-6 shadow-2xl max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar"
          >
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className="font-display text-2xl font-black uppercase tracking-tight text-white/70 hover:text-primary transition-all flex items-center justify-between group"
              >
                {item.label}
                <X size={16} className="opacity-0 group-hover:opacity-100 -rotate-45 group-hover:rotate-0 transition-all text-primary" />
              </a>
            ))}
            <div className="pt-6 border-t border-white/5 mt-2">
               <Link 
                 to="/cabinet"
                 onClick={() => setIsOpen(false)}
                 className="w-full bg-gradient-to-r from-primary to-secondary text-white text-base font-display font-black py-5 rounded-2xl uppercase tracking-[0.2em] shadow-xl shadow-primary/20 active:scale-95 transition-transform flex items-center justify-center"
               >
                 Личный кабинет
               </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}
