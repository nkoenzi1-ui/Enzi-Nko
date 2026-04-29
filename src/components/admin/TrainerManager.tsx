import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { collection, onSnapshot, addDoc, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { Plus, Edit2, Trash2, X, Save, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Trainer {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  description: string;
}

export default function TrainerManager() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTrainer, setCurrentTrainer] = useState<Partial<Trainer> | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'trainers'), orderBy('name'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Trainer));
      setTrainers(docs);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'trainers');
    });
    return unsubscribe;
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTrainer) return;

    try {
      if (currentTrainer.id) {
        const { id, ...data } = currentTrainer;
        await updateDoc(doc(db, 'trainers', id), data);
      } else {
        await addDoc(collection(db, 'trainers'), currentTrainer);
      }
      setIsEditing(false);
      setCurrentTrainer(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'trainers');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Вы уверены, что хотите удалить этого тренера?')) return;
    try {
      await deleteDoc(doc(db, 'trainers', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `trainers/${id}`);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCurrentTrainer(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter">Тренеры</h2>
          <p className="text-gray-500 text-sm">Управление командой клуба</p>
        </div>
        <button 
          onClick={() => {
            setCurrentTrainer({ name: '', role: '', specialty: '', experience: '', image: '', description: '' });
            setIsEditing(true);
          }}
          className="btn-primary py-3 !rounded-xl"
        >
          <Plus size={20} /> Добавить
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="glass-card flex flex-col gap-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-2">
              <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 flex gap-2">
                <button 
                  onClick={() => {
                    setCurrentTrainer(trainer);
                    setIsEditing(true);
                  }}
                  className="p-2 bg-white text-dark rounded-lg hover:bg-primary hover:text-white transition-all shadow-xl"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(trainer.id)}
                  className="p-2 bg-white text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all shadow-xl"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold">{trainer.name}</h3>
              <p className="text-primary text-xs font-bold uppercase tracking-widest">{trainer.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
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
              className="relative w-full max-w-2xl bg-dark-lighter border border-white/10 rounded-[32px] overflow-hidden"
            >
              <div className="p-8 h-[80vh] overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-black uppercase tracking-tighter">
                    {currentTrainer?.id ? 'Редактировать тренера' : 'Новый тренер'}
                  </h3>
                  <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSave} className="space-y-6">
                  {/* Image Upload Area */}
                  <div className="relative group aspect-video rounded-2xl overflow-hidden border-2 border-dashed border-white/10 hover:border-primary/50 transition-colors">
                    {currentTrainer?.image ? (
                      <img src={currentTrainer.image} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-500">
                        <Upload size={32} className="mb-2" />
                        <span className="text-xs font-bold uppercase tracking-widest">Загрузить фото</span>
                      </div>
                    )}
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Имя Фамилия</label>
                      <input 
                        required
                        value={currentTrainer?.name || ''}
                        onChange={e => setCurrentTrainer(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Должность</label>
                      <input 
                        required
                        value={currentTrainer?.role || ''}
                        onChange={e => setCurrentTrainer(prev => ({ ...prev, role: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Специализация</label>
                      <input 
                        required
                        value={currentTrainer?.specialty || ''}
                        onChange={e => setCurrentTrainer(prev => ({ ...prev, specialty: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Опыт</label>
                       <input 
                         required
                         value={currentTrainer?.experience || ''}
                         onChange={e => setCurrentTrainer(prev => ({ ...prev, experience: e.target.value }))}
                         className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none"
                       />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-2">Описание</label>
                    <textarea 
                      rows={4}
                      value={currentTrainer?.description || ''}
                      onChange={e => setCurrentTrainer(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-primary outline-none resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-4 mt-4">
                    <Save size={20} /> Сохранить изменения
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
