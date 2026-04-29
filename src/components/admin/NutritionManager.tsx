import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { Plus, Edit2, Trash2, X, Save, Upload, Coffee, Pizza, Salad } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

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

export default function NutritionManager() {
  const [plans, setPlans] = useState<NutritionPlan[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPlan, setCurrentPlan] = useState<Partial<NutritionPlan> | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'nutrition_plans'), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as NutritionPlan));
      setPlans(docs);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'nutrition_plans'));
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
        await updateDoc(doc(db, 'nutrition_plans', id), updateData);
      } else {
        await addDoc(collection(db, 'nutrition_plans'), data);
      }
      setIsEditing(false);
      setCurrentPlan(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'nutrition_plans');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Удалить этот план питания?')) return;
    try {
      await deleteDoc(doc(db, 'nutrition_plans', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `nutrition_plans/${id}`);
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
          <h2 className="text-3xl font-black uppercase tracking-tighter">Питание</h2>
          <p className="text-gray-500 text-sm">Планы правильного питания</p>
        </div>
        <button 
          onClick={() => {
            setCurrentPlan({ 
              title: '', goal: '', description: '', allowedFoods: '', 
              avoidFoods: '', calories: '', macros: '', schedule: '', image: '' 
            });
            setIsEditing(true);
          }}
          className="btn-primary py-3 !rounded-xl"
        >
          <Plus size={20} /> Добавить план
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="glass-card flex gap-6">
            <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0">
              <img src={plan.image} alt={plan.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold">{plan.title}</h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">{plan.goal}</p>
                <p className="text-gray-500 text-xs line-clamp-2">{plan.description}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setCurrentPlan(plan);
                    setIsEditing(true);
                  }}
                  className="flex-1 py-2 bg-white/5 hover:bg-primary hover:text-white rounded-lg transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase"
                >
                  <Edit2 size={14} /> Изменить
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
                    {currentPlan?.id ? 'Редактировать план' : 'Новый план питания'}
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
                            <span className="text-[10px] font-bold uppercase tracking-widest">Загрузить фото плана</span>
                          </div>
                        )}
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Название плана</label>
                        <input required value={currentPlan?.title || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, title: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" placeholder="Напр: Жиросжигание EXPRESS" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Основная цель</label>
                        <input required value={currentPlan?.goal || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, goal: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" placeholder="Напр: Снижение веса" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Ккал в день</label>
                          <input value={currentPlan?.calories || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, calories: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" placeholder="2200" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">БЖУ (%)</label>
                          <input value={currentPlan?.macros || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, macros: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none" placeholder="30/40/30" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2">Краткое описание</label>
                        <textarea rows={2} value={currentPlan?.description || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, description: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2 flex items-center gap-2"><Salad size={12} className="text-primary" /> Рекомендуемые продукты (через запятую)</label>
                        <textarea rows={3} value={currentPlan?.allowedFoods || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, allowedFoods: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2 flex items-center gap-2"><Pizza size={12} className="text-red-500" /> Исключить из рациона</label>
                        <textarea rows={3} value={currentPlan?.avoidFoods || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, avoidFoods: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500 ml-2 flex items-center gap-2"><Coffee size={12} className="text-secondary" /> Расписание приемов (Пример: 08:00 - Завтрак...)</label>
                    <textarea rows={4} value={currentPlan?.schedule || ''} onChange={e => setCurrentPlan(prev => ({ ...prev, schedule: e.target.value }))} className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none" />
                  </div>

                  <button type="submit" className="btn-primary w-full py-4 mt-4 !rounded-2xl">
                    <Save size={20} /> Сохранить план питания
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
