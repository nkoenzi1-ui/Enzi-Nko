import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, CheckCircle2, ChevronRight, ChevronLeft, Info, Loader2, AlertTriangle, User } from 'lucide-react';

interface BodyScannerFormProps {
  onAnalyze: (data: any) => Promise<void>;
  isAnalyzing: boolean;
}

const STEPS = [
  { id: 'info', title: 'Личные данные' },
  { id: 'photos', title: 'Фотографии' },
];

const PHOTO_SLOTS = [
  { id: 'front', label: 'Фото спереди', guide: 'Stand straight, arms slightly away from body' },
  { id: 'left', label: 'Фото слева', guide: 'Side view, shoulders relaxed' },
  { id: 'right', label: 'Фото справа', guide: 'Side view, posture straight' },
  { id: 'back', label: 'Фото сзади', guide: 'Back view, legs shoulder-width apart' },
];

export default function BodyScannerForm({ onAnalyze, isAnalyzing }: BodyScannerFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    gender: 'Мужской',
    height: '',
    weight: '',
    goal: 'Жиросжигание',
    experience: 'Начинающий',
    healthNotes: '',
  });

  const [photos, setPhotos] = useState<Record<string, string>>({});
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const handleFileUpload = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => ({ ...prev, [slotId]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const isInfoValid = formData.name && formData.height && formData.weight;
  const isPhotosValid = Object.keys(photos).length === 4;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPhotosValid) return;
    
    await onAnalyze({
      ...formData,
      photos
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= i ? 'bg-primary text-white' : 'bg-white/5 text-white/40 border border-white/10'}`}>
                {step > i ? <CheckCircle2 size={16} /> : i + 1}
              </div>
              <span className={`text-[10px] uppercase font-black tracking-widest ${step >= i ? 'text-white' : 'text-white/40'}`}>{s.title}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`w-12 h-[1px] ${step > i ? 'bg-primary' : 'bg-white/10'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8">
          <AnimatePresence mode="wait">
            {step === 0 ? (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">ФИО</label>
                    <input 
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Возраст</label>
                      <input 
                        type="number"
                        value={formData.age}
                        onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Пол</label>
                      <select 
                        value={formData.gender}
                        onChange={e => setFormData({...formData, gender: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all appearance-none"
                      >
                        <option value="Мужской">Мужской</option>
                        <option value="Женский">Женский</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Рост (см)</label>
                    <input 
                      type="number"
                      required
                      value={formData.height}
                      onChange={e => setFormData({...formData, height: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all"
                      placeholder="180"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Вес (кг)</label>
                    <input 
                      type="number"
                      required
                      value={formData.weight}
                      onChange={e => setFormData({...formData, weight: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all"
                      placeholder="85"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Цель</label>
                    <select 
                      value={formData.goal}
                      onChange={e => setFormData({...formData, goal: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all appearance-none"
                    >
                      <option value="Жиросжигание">Жиросжигание</option>
                      <option value="Набор массы">Набор массы</option>
                      <option value="Поддержание формы">Поддержание формы</option>
                      <option value="Рельеф">Рельеф</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Опыт тренировок</label>
                    <select 
                      value={formData.experience}
                      onChange={e => setFormData({...formData, experience: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all appearance-none"
                    >
                      <option value="Начинающий">Начинающий</option>
                      <option value="Средний">Средний</option>
                      <option value="Продвинутый">Продвинутый</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-white/40 ml-2">Заметки по здоровью (травмы, боли)</label>
                  <textarea 
                    value={formData.healthNotes}
                    onChange={e => setFormData({...formData, healthNotes: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-all resize-none"
                    rows={3}
                    placeholder="Например: боли в пояснице, колено..."
                  />
                </div>
                <div className="flex justify-end pt-4">
                  <button 
                    type="button"
                    disabled={!isInfoValid}
                    onClick={() => setStep(1)}
                    className="group flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
                  >
                    Далее <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="photos"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-primary/10 border border-primary/20 p-6 rounded-2xl flex gap-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                    <Info size={20} className="text-primary" />
                  </div>
                  <div className="text-sm">
                    <h4 className="font-bold uppercase tracking-tight text-white mb-1">Руководство по съемке</h4>
                    <p className="text-white/60 text-xs">Встаньте прямо, хорошее освещение, нейтральный фон. Весь корпус должен быть виден.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {PHOTO_SLOTS.map(slot => (
                    <div key={slot.id} className="space-y-3">
                      <div 
                        onClick={() => fileInputRefs.current[slot.id]?.click()}
                        className={`aspect-[3/4] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all relative group overflow-hidden ${photos[slot.id] ? 'border-primary' : 'border-white/10 hover:border-primary/40 text-white/20 hover:text-white/40'}`}
                      >
                        {photos[slot.id] ? (
                          <>
                            <img src={photos[slot.id]} className="w-full h-full object-cover" alt={slot.label} />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                               <Upload size={24} className="text-white" />
                            </div>
                            <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white">
                               <CheckCircle2 size={14} />
                            </div>
                          </>
                        ) : (
                          <>
                            <Camera size={32} />
                            <span className="text-[10px] uppercase font-bold tracking-widest text-center px-4 leading-tight">{slot.label}</span>
                          </>
                        )}
                        <input 
                          type="file"
                          accept="image/*"
                          ref={el => fileInputRefs.current[slot.id] = el}
                          className="hidden"
                          onChange={(e) => handleFileUpload(slot.id, e)}
                        />
                      </div>
                      <p className="text-[9px] text-white/30 italic text-center leading-tight">{slot.guide}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3">
                   <AlertTriangle className="text-red-500 shrink-0" size={16} />
                   <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">
                     Это не медицинская диагностика. Результаты носят консультативный характер.
                   </p>
                </div>

                <div className="flex justify-between pt-4">
                  <button 
                    type="button"
                    onClick={() => setStep(0)}
                    disabled={isAnalyzing}
                    className="flex items-center gap-3 px-8 py-4 bg-white/5 text-white/60 rounded-2xl font-black uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all border border-white/10"
                  >
                    <ChevronLeft size={18} /> Назад
                  </button>
                  <button 
                    type="submit"
                    disabled={!isPhotosValid || isAnalyzing}
                    className="group flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-xl shadow-primary/20"
                  >
                    {isAnalyzing ? (
                      <>
                        Анализируем <Loader2 size={18} className="animate-spin" />
                      </>
                    ) : (
                      <>
                        Начать анализ <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}
