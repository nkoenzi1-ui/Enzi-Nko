import { motion } from 'motion/react';
import { SCHEDULE } from '../constants';
import { Clock, User } from 'lucide-react';
import { useState } from 'react';

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(SCHEDULE[0].day);

  return (
    <section id="schedule" className="section-padding bg-dark relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
           <div className="text-primary font-display font-medium tracking-[0.3em] uppercase mb-4">Время тренировок</div>
           <h2 className="text-4xl md:text-5xl font-black mb-8">РАСПИСАНИЕ <span className="text-primary italic">ЗАНЯТИЙ</span></h2>
           
           <div className="flex flex-wrap justify-center gap-4">
              {SCHEDULE.map((day) => (
                <button
                  key={day.day}
                  onClick={() => setActiveDay(day.day)}
                  className={`px-8 py-3 rounded-full font-display font-bold uppercase tracking-widest transition-all duration-300 ${activeDay === day.day ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
                >
                  {day.day}
                </button>
              ))}
           </div>
        </div>

        <div className="glass rounded-[32px] overflow-hidden">
          <div className="grid grid-cols-1">
            {SCHEDULE.find(d => d.day === activeDay)?.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors group px-12`}
              >
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-3 text-glow-purple">
                    <Clock size={24} className="text-secondary" />
                    <span className="text-3xl font-display font-black group-hover:text-primary transition-colors">{item.time}</span>
                  </div>
                  <div className="h-12 w-px bg-white/10 hidden md:block" />
                  <div>
                    <h3 className="text-2xl font-black uppercase text-white group-hover:text-glow-purple transition-all">{item.activity}</h3>
                    <div className="flex items-center gap-2 text-white/60 text-sm mt-1">
                       <User size={14} className="text-primary" />
                       {item.trainer}
                    </div>
                  </div>
                </div>
                
                <button className="btn-outline py-2 px-6 text-xs scale-90 md:scale-100 opacity-60 group-hover:opacity-100 group-hover:border-primary group-hover:text-primary transition-all">
                  Записаться
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
