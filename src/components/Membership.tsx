import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Flame } from 'lucide-react';
import { PRICING } from '../constants';

interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular: boolean;
}

export default function Membership() {
  const [plans, setPlans] = useState<MembershipPlan[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'membership_plans'), orderBy('price'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MembershipPlan));
        setPlans(docs);
      } else {
        setPlans(PRICING.map((p, i) => ({ id: `static-${i}`, ...p })));
      }
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'membership_plans'));
    return unsubscribe;
  }, []);

  return (
    <section id="membership" className="section-padding bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-secondary font-display font-bold tracking-[0.4em] uppercase text-xs mb-4"
          >
            Тарифные планы
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter"
          >
            Выберите свой <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary italic">путь силы</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative bg-gradient-to-br border rounded-[32px] p-10 flex flex-col transition-all duration-500 overflow-hidden group ${plan.isPopular ? 'from-primary/20 to-black border-primary/50 shadow-2xl shadow-primary/20' : 'from-white/5 to-transparent border-white/10 hover:bg-white/5'}`}
            >
               {plan.isPopular && (
                 <div className="absolute top-8 right-8 p-2 bg-primary/20 rounded-xl text-primary">
                   <Flame size={20} fill="currentColor" />
                 </div>
               )}

               <div className="mb-10 relative z-10">
                 <h3 className={`text-xs font-bold uppercase tracking-[0.3em] mb-4 ${plan.isPopular ? 'text-primary' : 'text-white/40'}`}>{plan.name}</h3>
                 <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-white/40 uppercase font-display text-[10px] tracking-widest leading-none">₽ / {plan.period}</span>
                 </div>
               </div>

               <div className="flex-1 space-y-4 mb-12 relative z-10">
                 {plan.features.map((feature, j) => (
                   <div key={j} className="flex items-center gap-4 group/item">
                      <div className={`w-2 h-2 rounded-full transition-all duration-300 ${plan.isPopular ? 'bg-primary' : 'bg-white/20'}`} />
                      <span className="text-white/70 text-sm font-medium tracking-tight group-hover/item:text-white transition-colors">{feature}</span>
                   </div>
                 ))}
               </div>

               <button className={`w-full py-4 rounded-2xl font-display font-bold uppercase tracking-widest text-xs transition-all duration-300 relative z-10 ${plan.isPopular ? 'btn-primary' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}>
                 Активировать
               </button>

               {/* Decorative Background for Popular Plan */}
               {plan.isPopular && (
                  <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
               )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
