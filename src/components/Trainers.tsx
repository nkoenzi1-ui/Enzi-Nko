import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Trophy, Star, ArrowRight } from 'lucide-react';

interface Trainer {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
}

export default function Trainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'trainers'), orderBy('name'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Trainer));
      setTrainers(docs);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'trainers');
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <section id="trainers" className="section-padding bg-dark-lighter relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-secondary font-display font-medium tracking-[0.3em] uppercase mb-4"
          >
            Элита DOSTUC
          </motion.div>
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-black mb-6"
          >
            Профессиональные <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">наставники</span>
          </motion.h2>
          <motion.p
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.3 }}
             viewport={{ once: true }}
             className="text-white/60 max-w-2xl mx-auto"
          >
             {trainers.length > 0 ? "За каждым великим достижением стоит правильный наставник. Наши тренеры — чемпионы и эксперты, готовые привести вас к результату." : "Команда профессионалов готовится к встрече с вами."}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative perspective-1000"
            >
              <div className="relative h-[500px] rounded-[40px] overflow-hidden transition-all duration-700 shadow-2xl group-hover:rotate-x-6 group-hover:-translate-y-4">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Stats badge */}
                <div className="absolute top-6 left-6 glass px-4 py-2 rounded-xl flex items-center gap-2">
                   <Star size={16} className="text-yellow-500 fill-yellow-500" />
                   <span className="text-xs font-bold font-display tracking-widest">{trainer.experience}</span>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-8">
                  <div className="text-secondary font-display font-bold tracking-[0.2em] uppercase text-xs mb-2">{trainer.role}</div>
                  <h3 className="text-3xl font-black mb-1 group-hover:text-primary transition-colors text-glow-purple">{trainer.name}</h3>
                  <div className="flex items-center gap-2 text-white/80 text-sm mb-6">
                    <Trophy size={14} className="text-primary" />
                    {trainer.specialty}
                  </div>
                  
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <button className="flex-1 bg-white text-dark font-display font-bold py-3 rounded-xl hover:bg-primary hover:text-white transition-colors uppercase text-xs tracking-widest">
                      Профиль
                    </button>
                    <button className="px-5 border border-white/20 rounded-xl hover:border-primary transition-colors">
                       <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
