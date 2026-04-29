import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../constants';

interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
}

export default function Programs() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'programs'), orderBy('title'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Program));
        setPrograms(docs);
      } else {
        setPrograms(PROGRAMS.map((p, i) => ({ id: `static-${i}`, ...p })));
      }
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'programs'));
    return unsubscribe;
  }, []);

  return (
    <section id="programs" className="section-padding bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="text-secondary font-display font-bold tracking-[0.4em] uppercase text-xs mb-4">Наши программы</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
              Тренировки под <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">ваши задачи</span>
            </h2>
          </motion.div>
          <motion.button 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-white/40 uppercase font-display font-bold tracking-widest text-[10px] hover:text-white transition-colors flex items-center gap-2 group"
          >
            Все направления <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[450px] rounded-[32px] overflow-hidden cursor-pointer border border-white/5 hover:border-primary/30 transition-colors"
            >
              <img 
                src={program.image} 
                alt={program.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-10 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                 <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Level Up</span>
                    <div className="w-6 h-[1px] bg-primary"></div>
                 </div>
                 <h3 className="text-3xl font-black mb-3 drop-shadow-lg text-glow-purple">{program.title}</h3>
                 <p className="text-white/70 text-sm mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                   {program.description}
                 </p>
                 <button className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/10 text-white rounded-2xl flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <ArrowRight size={20} />
                 </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
