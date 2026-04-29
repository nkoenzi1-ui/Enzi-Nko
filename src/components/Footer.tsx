import { NAV_ITEMS } from '../constants';
import { useAdmin } from '../context/AdminContext';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { settings } = useAdmin();
  return (
    <footer className="bg-dark pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 lg:col-span-2">
           <a href="#" className="flex items-center gap-2 group mb-8">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-0 transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                <span className="text-white font-display font-black text-xl -rotate-45 group-hover:rotate-0 transition-all">D</span>
              </div>
              <span className="font-display font-black text-2xl tracking-tighter text-white">DOS<span className="text-primary italic">TUC</span></span>
            </a>
            <p className="text-white/60 text-lg max-w-sm leading-relaxed mb-8">
               {settings?.heroDescription || "Мы создаем новый стандарт фитнеса. Присоединяйтесь к DOSTUC и начните свой путь к совершенной форме уже сегодня."}
            </p>
        </div>

        <div>
           <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-8 text-white">Навигация</h4>
           <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a key={item.label} href={item.href} className="text-white/60 hover:text-white transition-colors text-sm uppercase tracking-widest font-bold">
                   {item.label}
                </a>
              ))}
              <Link to="/admin" className="text-secondary hover:text-white transition-colors text-sm uppercase tracking-widest font-bold mt-4">Панель управления</Link>
           </div>
        </div>

        <div>
           <h4 className="font-display font-bold uppercase tracking-widest text-sm mb-8 text-white">Режим работы</h4>
           <div className="space-y-4">
              <div className="flex flex-col gap-1 text-sm">
                 <span className="text-white font-bold tracking-widest">{settings?.workingHours || "Пн - Пт: 07:00 - 23:00, Сб - Вс: 09:00 - 21:00"}</span>
              </div>
           </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
         <p className="text-white/20 text-xs uppercase tracking-[0.2em]">
            © 2026 DOSTUC Fitness. Все права защищены.
         </p>
         <div className="flex gap-8">
            <a href="#" className="text-white/20 text-xs uppercase tracking-[0.1em] hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-white/20 text-xs uppercase tracking-[0.1em] hover:text-white transition-colors">Оферта</a>
         </div>
      </div>
    </footer>
  );
}
