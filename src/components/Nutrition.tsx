import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Apple, Salad, Pizza, Coffee, X, ChevronRight, Calculator, Flame } from 'lucide-react';

interface NutritionPlan {
  id: string;
  title: string;
  goal: string;
  description: string;
  allowedFoods: string;
  avoidFoods: string;
  calories: string;
  macros: string;
  schedule: string;
  image: string;
  updatedAt: string;
}

export default function Nutrition() {
  const [plans, setPlans] = useState<NutritionPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<NutritionPlan | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'nutrition_plans'), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as NutritionPlan));
      setPlans(docs);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'nutrition_plans'));
    return unsubscribe;
  }, []);

  return (
    <section id="nutrition" className="section-padding bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 text-primary mb-4"
            >
              <div className="w-12 h-px bg-primary" />
              <span className="font-display font-bold uppercase tracking-[0.3em] text-sm">Правильное питание</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-none"
            >
              Топливо для <span className="text-secondary italic">результатов</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group glass-card flex flex-col p-4"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                 <img src={plan.image || 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1000'} alt={plan.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute top-4 left-4">
                    <div className="bg-dark/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                       <Flame size={14} className="text-primary" />
                       <span className="text-xs font-bold text-white">{plan.calories} ККАЛ</span>
                    </div>
                 </div>
              </div>

              <div className="flex-1 flex flex-col px-2">
                <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors text-glow-purple">{plan.title}</h3>
                <p className="text-secondary font-bold uppercase tracking-widest text-[10px] mb-4">{plan.goal}</p>
                <p className="text-white/60 text-sm leading-relaxed mb-8 line-clamp-3 italic">"{plan.description}"</p>
                
                <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                   <div className="flex gap-1">
                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-secondary">
                        <Calculator size={14} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[8px] text-white/60 uppercase tracking-widest font-bold">БЖУ (%)</span>
                        <span className="text-[10px] text-white font-bold">{plan.macros}</span>
                      </div>
                   </div>
                   <button 
                    onClick={() => setSelectedPlan(plan)}
                    className="flex items-center gap-2 text-primary font-bold uppercase text-[10px] tracking-widest group/btn"
                   >
                     Подробнее <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/90 backdrop-blur-md"
              onClick={() => setSelectedPlan(null)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-dark-lighter border border-white/10 rounded-[40px] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 h-[85vh]">
                <div className="relative">
                  <img src={selectedPlan.image} alt={selectedPlan.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60" />
                  <button onClick={() => setSelectedPlan(null)} className="absolute top-6 left-6 w-12 h-12 rounded-full bg-dark/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-primary transition-colors">
                    <X size={24} />
                  </button>
                </div>
                <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar bg-dark-lighter">
                  <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-4 block">{selectedPlan.goal}</span>
                  <h3 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-6 leading-tight">{selectedPlan.title}</h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-10">
                     <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-white/60 uppercase tracking-widest font-bold block mb-1">Калории</span>
                        <span className="text-xl font-bold text-white">{selectedPlan.calories} ккал</span>
                     </div>
                     <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <span className="text-[10px] text-white/60 uppercase tracking-widest font-bold block mb-1">Макронутриенты (%)</span>
                        <span className="text-xl font-bold text-white">{selectedPlan.macros}</span>
                     </div>
                  </div>

                  <div className="space-y-10">
                    <section>
                       <h4 className="flex items-center gap-3 text-secondary font-bold uppercase tracking-widest text-xs mb-4">
                          <Salad size={16} /> Рекомендуемые продукты
                       </h4>
                       <div className="flex flex-wrap gap-2">
                          {selectedPlan.allowedFoods.split(',').map((food, i) => (
                            <span key={i} className="px-4 py-2 bg-white/5 rounded-full text-sm text-white/80 border border-white/5">{food.trim()}</span>
                          ))}
                       </div>
                    </section>

                    <section>
                       <h4 className="flex items-center gap-3 text-red-500 font-bold uppercase tracking-widest text-xs mb-4">
                          <Pizza size={16} /> Исключить
                       </h4>
                       <div className="flex flex-wrap gap-2 opacity-60">
                          {selectedPlan.avoidFoods.split(',').map((food, i) => (
                            <span key={i} className="px-4 py-2 bg-red-500/10 rounded-full text-sm text-red-400 border border-red-500/10">{food.trim()}</span>
                          ))}
                       </div>
                    </section>

                    <section>
                       <h4 className="flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-xs mb-4">
                          <Coffee size={16} /> Режим питания
                       </h4>
                       <div className="space-y-3">
                          {selectedPlan.schedule.split('\n').map((line, i) => (
                            <div key={i} className="p-4 bg-white/5 rounded-2xl text-sm border-l-2 border-primary">
                               {line}
                            </div>
                          ))}
                       </div>
                    </section>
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
