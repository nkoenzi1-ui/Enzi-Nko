import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Activity, Flame } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { STATS } from '../constants';

export default function Hero() {
  const { settings } = useAdmin();
  
  if (!settings) return null;

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Main Hero Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="col-span-12 lg:col-span-8 bg-gradient-to-br from-white/10 to-white/0 border border-white/10 rounded-[40px] p-10 md:p-16 flex flex-col justify-end relative overflow-hidden group shadow-2xl"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none">
                <div className="w-[150%] h-[150%] border border-white/5 rotate-12 rounded-[100px] flex items-center justify-center">
                   <div className="w-[80%] h-[80%] border border-white/10 rounded-[100px]"></div>
                </div>
             </div>

             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.4 }}
               className="flex items-center gap-3 text-secondary font-display font-bold tracking-[0.4em] uppercase text-xs mb-6"
             >
               <Flame size={14} className="fill-current" />
               {settings.heroSubtitle}
             </motion.div>
             
             <h1 className="text-4xl md:text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-8 drop-shadow-2xl">
               {settings.heroTitle.split('. ').map((part: string, i: number) => (
                 <React.Fragment key={i}>
                   {i === 0 ? part + '.' : <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{part}</span>}
                   {i === 0 && <br />}
                 </React.Fragment>
               ))}
             </h1>
             
             <p className="text-white/70 text-lg max-w-lg mb-10 leading-relaxed">
               {settings.heroDescription}
             </p>

             <div className="flex flex-wrap gap-4">
                <button className="btn-primary px-10">
                  Записаться
                </button>
                <button className="btn-outline px-10">
                  Абонементы
                </button>
             </div>
          </motion.div>

          {/* Stats Column */}
          <div className="col-span-12 lg:col-span-4 grid grid-cols-2 gap-6">
             {STATS.map((stat, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.1 * i }}
                 viewport={{ once: true }}
                 className="bg-white/5 border border-white/10 rounded-[32px] p-6 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors"
               >
                 <span className={`text-4xl font-black ${i % 2 === 0 ? 'text-secondary' : 'text-primary'}`}>{stat.value}</span>
                 <span className="text-[10px] uppercase font-bold text-gray-500 tracking-[0.2em] mt-3 whitespace-nowrap">{stat.label}</span>
               </motion.div>
             ))}

             {/* Additional Bento Card (Visual) */}
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
               viewport={{ once: true }}
               className="col-span-2 bg-gradient-to-tr from-secondary/20 to-black border border-secondary/20 rounded-[32px] p-8 flex flex-col justify-between"
             >
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Живой мониторинг</span>
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Activity size={16} className="text-secondary" />
                  </div>
                </div>
                <div className="space-y-3">
                   <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: "0%" }}
                        whileInView={{ width: "75%" }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-secondary"
                      />
                   </div>
                   <div className="flex justify-between text-[10px] uppercase font-bold text-white/40 tracking-widest">
                      <span>Нагрузка в зале</span>
                      <span>75%</span>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
