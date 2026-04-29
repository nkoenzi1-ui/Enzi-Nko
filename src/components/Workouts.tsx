import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Dumbbell, Clock, Zap, X, ChevronRight, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

interface WorkoutPlan {
  id: string;
  title: string;
  goal: string;
  difficulty: string;
  duration: string;
  frequency: string;
  exercises: string;
  technique: string;
  mistakes: string;
  image: string;
  updatedAt: string;
}

export default function Workouts() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<WorkoutPlan | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'workout_plans'), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WorkoutPlan));
      setPlans(docs);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'workout_plans'));
    return unsubscribe;
  }, []);

  return (
    <section id="workouts" className="section-padding bg-dark-lighter relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 text-secondary mb-4"
            >
              <div className="w-12 h-px bg-secondary" />
              <span className="font-display font-bold uppercase tracking-[0.3em] text-sm">Тренировки</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none"
            >
              План покорения <span className="text-primary italic">вершин</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative h-[500px] rounded-[32px] overflow-hidden cursor-pointer"
              onClick={() => setSelectedPlan(plan)}
            >
               <img src={plan.image} alt={plan.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
               
               <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex gap-2 mb-4">
                     <span className="px-3 py-1 bg-primary/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-primary border border-primary/20">{plan.difficulty}</span>
                     <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/10">{plan.frequency}</span>
                  </div>
                  <h3 className="text-3xl font-display font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">{plan.title}</h3>
                  <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-6">{plan.goal}</p>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                     <div className="flex items-center gap-2">
                        <Clock size={16} className="text-secondary" />
                        <span className="text-sm font-bold">{plan.duration}</span>
                     </div>
                     <button className="ml-auto w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                        <ChevronRight size={20} />
                     </button>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Workout Detail Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/95 backdrop-blur-xl"
              onClick={() => setSelectedPlan(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl bg-dark-lighter border border-white/10 rounded-[48px] overflow-hidden shadow-2xl shadow-primary/10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 h-[90vh]">
                <div className="lg:col-span-5 relative h-64 lg:h-full">
                  <img src={selectedPlan.image} alt={selectedPlan.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-dark/40 to-transparent" />
                  <button onClick={() => setSelectedPlan(null)} className="absolute top-8 left-8 w-14 h-14 rounded-full bg-dark/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-primary transition-all group">
                    <X size={28} className="group-hover:rotate-90 transition-transform" />
                  </button>
                </div>

                <div className="lg:col-span-7 p-8 md:p-16 overflow-y-auto custom-scrollbar">
                  <div className="flex flex-wrap gap-3 mb-8">
                     <span className="px-5 py-2 bg-primary/10 rounded-full text-xs font-bold uppercase tracking-widest text-primary border border-primary/20">{selectedPlan.difficulty}</span>
                     <span className="px-5 py-2 bg-secondary/10 rounded-full text-xs font-bold uppercase tracking-widest text-secondary border border-secondary/20">{selectedPlan.duration}</span>
                     <span className="px-5 py-2 bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest text-white border border-white/5">{selectedPlan.frequency}</span>
                  </div>

                  <h3 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4 leading-tight">{selectedPlan.title}</h3>
                  <div className="flex items-center gap-3 text-white/60 mb-12">
                     <TrendingUp size={18} className="text-secondary" />
                     <span className="uppercase tracking-[0.2em] font-bold text-sm">Цель: {selectedPlan.goal}</span>
                  </div>

                  <div className="space-y-12">
                    <section>
                       <h4 className="flex items-center gap-4 font-display font-black uppercase tracking-tight text-xl mb-6">
                          <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary"><Dumbbell size={18} /></span>
                          Упражнения
                       </h4>
                       <div className="grid grid-cols-1 gap-3">
                          {selectedPlan.exercises.split('\n').map((line, i) => (
                            <div key={i} className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group">
                               <span className="text-white font-medium group-hover:text-primary transition-colors">{line.split(':')[0]}</span>
                               <span className="text-sm font-mono text-white/60 group-hover:text-white/80">{line.split(':')[1]}</span>
                            </div>
                          ))}
                       </div>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <section className="p-8 rounded-[32px] bg-secondary/5 border border-secondary/10">
                         <h4 className="flex items-center gap-3 text-secondary font-bold uppercase tracking-widest text-xs mb-6">
                            <CheckCircle2 size={16} /> Техника и советы
                         </h4>
                         <p className="text-sm leading-relaxed text-white/70 whitespace-pre-wrap">{selectedPlan.technique}</p>
                      </section>

                      <section className="p-8 rounded-[32px] bg-red-500/5 border border-red-500/10">
                         <h4 className="flex items-center gap-3 text-red-500 font-bold uppercase tracking-widest text-xs mb-6">
                            <AlertTriangle size={16} /> Ошибки
                         </h4>
                         <p className="text-sm leading-relaxed text-white/70 whitespace-pre-wrap">{selectedPlan.mistakes}</p>
                      </section>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
