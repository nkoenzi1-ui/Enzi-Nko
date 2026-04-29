import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { Plus, Edit2, Trash2, X, Save, Upload, Dumbbell, Zap, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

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

export default function WorkoutManager() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<Partial<WorkoutPlan> | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'workout_plans'), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WorkoutPlan));
      setPlans(docs);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'workout_plans'));
    return unsubscribe;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPlan) return;

    try {
      const data = {
        ...currentPlan,
        updatedAt: new Date().toISOString(),
      };
      if (currentPlan.id) {
        const { id, ...updateData } = data;
        await updateDoc(doc(db, 'workout_plans', id), updateData);
      } else {
        await addDoc(collection(db, 'workout_plans'), data);
      }
      setIsEditing(false);
      setCurrentPlan(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'workout_plans');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Удалить этот график тренировок?')) return;
    try {
      await deleteDoc(doc(db, 'workout_plans', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `workout_plans/${id}`);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentPlan(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter">Тренировки</h2>
          <p className="text-gray-500 text-sm">Профессиональные планы занятий</p>
        </div>
        <button 
          onClick={() => {
            setCurrentPlan({ 
              title: '', goal: '', difficulty: 'Средний', duration: '', 
              frequency: '', exercises: '', technique: '', mistakes: '', image: '' 
            });
            setIsEditing(true);
          }}
          className="btn-primary py-3 !rounded-xl"
        >
          <Plus size={20} /> Создать план
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="glass-card flex flex-col group overflow-hidden">
            <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
              <img src={plan.image} alt={plan.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              <div className="absolute top-2 right-2 flex gap-1">
                 <div className="bg-primary/80 backdrop-blur-md text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded-md text-white">{plan.difficulty}</div>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-1">{plan.title}</h3>
              <p className="text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-4">{plan.goal}</p>
              
              <div className="grid grid-cols-2 gap-2 mb-6">
                <div className="bg-white/5 p-2 rounded-lg text-center">
                   <Clock size={14} className="mx-auto mb-1 text-gray-500" />
                   <div className="text-[10px] font-bold uppercase tracking-widest text-white">{plan.duration}</div>
                </div>
                <div className="bg-white/5 p-2 rounded-lg text-center">
                   <Zap size={14} className="mx-auto mb-1 text-gray-500" />
                   <div className="text-[10px] font-bold uppercase tracking-widest text-white">{plan.frequency}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setCurrentPlan(plan);
                    setIsEditing(true);
                  }}
                  className="flex-1 py-2 bg-white/5 hover:bg-primary hover:text-white rounded-lg transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase"
                >
                  <Edit2 size={14} /> Правка
                </button>
                <button 
                  onClick={() => handleDelete(plan.id)}
                  className="p-2 bg-white/5 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
              onClick={() => setIsEditing(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-dark-lighter border border-white/10 rounded-[32px] overflow-hidden"
            >
              <div className="p-8 h-[85vh] overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-black uppercase tracking-tighter">
                    {currentPlan?.id ? 'План тренировок' : 'Новый тренировочный план'}
                  </h3>
                  <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSave} className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div className="aspect-video relative group rounded-2xl overflow-hidden border-2 border-dashed border-white/10 hover:border-primary/50 transition-colors">
                          {currentPlan?.image ? (
                            <img src={currentPlan.image} className="w-full h-full object-cover" alt="Preview" />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                              <Upload size={32} className="mb-2" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">Обложка тренировки</span>
                            </div>
                          )}
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Название программы</label>
                          <input required value={currentPlan?.title || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, title: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Сложность</label>
                             <select value={currentPlan?.difficulty || 'Средний'} onChange={e => setCurrentPlan(prev => ({ ...prev, difficulty: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none appearance-none">
                                <option className="bg-dark">Новичок</option>
                                <option className="bg-dark">Средний</option>
                                <option className="bg-dark">Продвинутый</option>
                                <option className="bg-dark">PRO</option>
                             </select>
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Цель</label>
                             <input required value={currentPlan?.goal || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, goal: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" />
                           </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Длительность</label>
                            <input value={currentPlan?.duration || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, duration: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" placeholder="60 мин" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Частота</label>
                            <input value={currentPlan?.frequency || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, frequency: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" placeholder="3 раза в нед" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2 flex items-center gap-2"><Dumbbell size={12} className="text-primary" /> Список упражнений (Подходы х Повторения)</label>
                          <textarea rows={5} value={currentPlan?.exercises || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, exercises: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none font-mono text-xs" />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Техника и советы</label>
                          <textarea rows={3} value={currentPlan?.technique || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, technique: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none text-sm" />
                        </div>
                      </div>
                   </div>

                   <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2 text-red-500">Частые ошибки</label>
                     <textarea rows={2} value={currentPlan?.mistakes || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, mistakes: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none text-sm" />
                   </div>

                   <button type="submit" className="btn-primary w-full py-4 mt-4 !rounded-2xl">
                    <Save size={20} /> Сохранить тренировочный план
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
