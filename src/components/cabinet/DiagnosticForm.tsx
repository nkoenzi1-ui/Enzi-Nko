import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Save, User, Ruler, Activity, Target, ShieldAlert, BadgeInfo, MessageSquare, ClipboardCheck, ChevronRight, ChevronLeft } from 'lucide-react';
import { db } from '../../lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

interface DiagnosticFormProps {
  userId: string;
  onSuccess: () => void;
}

const SECTIONS = [
  { id: 'basics', title: '1. Негизги маалыматтар / Основные данные', icon: User },
  { id: 'measurements', title: '2. Дене өлчөмдөрү / Замеры тела', icon: Ruler },
  { id: 'indicators', title: '3. Көрсөткүчтөр / Показатели', icon: Activity },
  { id: 'analysis', title: '4. Анализ / Анализ зон', icon: Target },
  { id: 'goals', title: '5. Максат / Цель', icon: Target },
  { id: 'healthCondition', title: '6. Ден соолук абалы / Состояние здоровья', icon: ShieldAlert },
  { id: 'prepLevel', title: '7. Даярдык деңгээли / Уровень подготовки', icon: ClipboardCheck },
  { id: 'nutrition', title: '8. Тамактануу / Питание', icon: BadgeInfo },
  { id: 'notes', title: '9. Кошумча маалымат / Дополнительно', icon: MessageSquare },
];

export default function DiagnosticForm({ userId, onSuccess }: DiagnosticFormProps) {
  const [formData, setFormData] = useState<any>({
    fio: '',
    gender: '',
    height: '',
    weight: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    measurements: {
      chest: '',
      waist: '',
      belly: '',
      thigh: '',
      arm: '',
      neck: '',
      calf: '',
      wrist: '',
    },
    indicators: {
      bmi: '',
      condition: '',
      bodyFat: '',
      overallScore: '',
    },
    goals: {
      fatArea: '',
      strengthArea: '',
      mainGoal: '',
    },
    healthStatus: {
      bloodPressure: 'Жок / Нет',
      backPain: 'Жок / Нет',
      jointPain: 'Жок / Нет',
      breathing: 'Жок / Нет',
      sleep: '',
      otherIllnesses: '',
      healthNotes: '',
    },
    prepLevel: 'Начинающий / Жаңыдан баштаган',
    nutrition: {
      habits: '',
      waterIntake: '',
      dietType: '',
      harmfulHabits: '',
      additionalNotes: '',
    },
    additionalInfo: {
      specialNeeds: '',
      clientWishes: '',
      extraComments: '',
    },
    trainerNotes: {
      observations: '',
      recommendations: '',
      focusAreas: '',
      shortPlan: '',
    }
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const docRef = doc(db, 'diagnostics', userId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFormData(docSnap.data());
        }
      } catch (error) {
        console.error("Error loading diagnostic data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [userId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'diagnostics', userId), {
        ...formData,
        userId,
        updatedAt: serverTimestamp(),
      });
      onSuccess();
    } catch (error) {
      console.error("Error saving diagnostic data:", error);
      alert("Ошибка при сохранении данных. Пожалуйста, попробуйте еще раз.");
    } finally {
      setSaving(false);
    }
  };

  const updateNested = (category: string, field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <div className="glass-card max-w-5xl mx-auto p-0 overflow-hidden shadow-2xl border-white/5 bg-black/40 backdrop-blur-3xl">
      <div className="grid grid-cols-1 lg:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="bg-white/5 p-6 border-r border-white/5 space-y-1 lg:block hidden">
          {SECTIONS.map((section, index) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveTab(index)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left group ${activeTab === index ? 'bg-primary text-white' : 'text-white/40 hover:bg-white/10'}`}
              >
                <Icon size={18} className={activeTab === index ? 'text-white' : 'group-hover:text-primary'} />
                <span className="text-[11px] font-bold uppercase tracking-widest">{section.title.split('/')[1] || section.title}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Header Tabs */}
        <div className="lg:hidden flex overflow-x-auto p-4 gap-2 bg-white/5 no-scrollbar scroll-smooth">
          {SECTIONS.map((section, index) => (
            <button
              key={section.id}
              onClick={() => setActiveTab(index)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === index ? 'bg-primary text-white' : 'bg-white/5 text-white/40'}`}
            >
              Секция {index + 1}
            </button>
          ))}
        </div>

        {/* Form Content */}
        <div className="lg:col-span-3 p-8 md:p-12 min-h-[600px] flex flex-col">
          <form onSubmit={handleSubmit} className="flex-1">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-black uppercase tracking-tight mb-10 flex items-center gap-3">
                <span className="text-primary">{activeTab + 1}.</span>
                {SECTIONS[activeTab].title}
              </h2>

              {activeTab === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">ФИО / Аты-жөнү</label>
                    <input 
                      required
                      value={formData.fio}
                      onChange={e => setFormData({...formData, fio: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Пол / Жынысы</label>
                    <select 
                      value={formData.gender}
                      onChange={e => setFormData({...formData, gender: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors appearance-none"
                    >
                      <option value="">Выбрать / Тандоо</option>
                      <option value="Мужской">Мужской / Эркек</option>
                      <option value="Женский">Женский / Аял</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Рост (см) / Бою</label>
                    <input 
                      type="number"
                      value={formData.height}
                      onChange={e => setFormData({...formData, height: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                      placeholder="180"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Вес (кг) / Салмагы</label>
                    <input 
                      type="number"
                      value={formData.weight}
                      onChange={e => setFormData({...formData, weight: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                      placeholder="80"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Номер телефона</label>
                    <input 
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                      placeholder="+996..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Дата / Күнү</label>
                    <input 
                      type="date"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Object.keys(formData.measurements).map((field) => {
                    const labels: any = {
                      chest: 'Грудь / Көкүрөк',
                      waist: 'Талия / Бел',
                      belly: 'Живот / Карын',
                      thigh: 'Бедро / Сан',
                      arm: 'Рука / Кол',
                      neck: 'Шея / Моюн',
                      calf: 'Икра / Балтыр',
                      wrist: 'Запястье / Билек'
                    };
                    return (
                      <div key={field} className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/40 ml-2">{labels[field]}</label>
                        <input 
                          type="number"
                          value={formData.measurements[field]}
                          onChange={e => updateNested('measurements', field, e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                          placeholder="см"
                        />
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">BMI (индекс)</label>
                    <input 
                      value={formData.indicators.bmi}
                      onChange={e => updateNested('indicators', 'bmi', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Физикалык абалы / Физ. состояние</label>
                    <input 
                      value={formData.indicators.condition}
                      onChange={e => updateNested('indicators', 'condition', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Уровень жира / Май деңгээли</label>
                    <input 
                      value={formData.indicators.bodyFat}
                      onChange={e => updateNested('indicators', 'bodyFat', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Общая оценка / Жалпы баалоо</label>
                    <input 
                      value={formData.indicators.overallScore}
                      onChange={e => updateNested('indicators', 'overallScore', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                    />
                  </div>
                </div>
              )}

              {activeTab === 3 && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2 block">Кайсы жерде эң көп май топтолгон? / Где больше всего жира?</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {['Живот / Карын', 'Бёдра / Сан', 'Ноги / Буттар', 'Руки / Колдор', 'Талия / Бел', 'Всё тело / Баары'].map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateNested('goals', 'fatArea', opt)}
                          className={`py-3 px-2 rounded-xl border text-[10px] font-bold transition-all ${formData.goals.fatArea === opt ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white/5 border-white/10 text-white/40 hover:border-primary/50'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2 block">Кайсы жерин күчөткүңүз келет? / Что хотите укрепить?</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                      {['Пресс', 'Грудь / Көкүрөк', 'Ноги / Буттар', 'Руки / Колдор', 'Спина / Арка', 'Талия / Бел'].map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateNested('goals', 'strengthArea', opt)}
                          className={`py-3 px-2 rounded-xl border text-[10px] font-bold transition-all ${formData.goals.strengthArea === opt ? 'bg-secondary border-secondary text-white shadow-lg shadow-secondary/20' : 'bg-white/5 border-white/10 text-white/40 hover:border-secondary/50'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 4 && (
                <div className="space-y-4">
                   <label className="text-xs uppercase tracking-widest text-white/40 ml-2 block">Сиздин максатыңыз? / Ваша цель?</label>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {[
                        'Weight loss / Арыктоо',
                        'Muscle gain / Булчуң өстүрүү',
                        'Fat burning / Майды күйгүзүү',
                        'Improve endurance / Чыдамкайлыкты жогорулатуу',
                        'Improve body shape / Фигураны жакшыртуу',
                        'General fitness / Жалпы фитнес'
                      ].map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateNested('goals', 'mainGoal', opt)}
                          className={`py-4 px-6 rounded-2xl border text-xs font-bold transition-all text-left ${formData.goals.mainGoal === opt ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'}`}
                        >
                          {opt}
                        </button>
                      ))}
                   </div>
                </div>
              )}

              {activeTab === 5 && (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { id: 'bloodPressure', label: 'Кан басымы / Давление' },
                        { id: 'backPain', label: 'Бел оорусу / Боль в спине' },
                        { id: 'jointPain', label: 'Муун оорусу / Боль в суставах' },
                        { id: 'breathing', label: 'Дем алуу / Проблемы с дыханием' }
                      ].map(item => (
                        <div key={item.id} className="space-y-2">
                           <label className="text-xs uppercase tracking-widest text-white/40 ml-2">{item.label}</label>
                           <div className="flex gap-2">
                              {['Ооба / Да', 'Жок / Нет'].map(val => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => updateNested('healthStatus', item.id, val)}
                                  className={`flex-1 py-3 rounded-xl border text-xs font-bold transition-all ${formData.healthStatus[item.id] === val ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 text-white/40'}`}
                                >
                                  {val}
                                </button>
                              ))}
                           </div>
                        </div>
                      ))}
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Уйку / Сон</label>
                        <input 
                          value={formData.healthStatus.sleep}
                          onChange={e => updateNested('healthStatus', 'sleep', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                          placeholder="Ваш ответ"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Башка оорулар / Другие болезни</label>
                        <input 
                          value={formData.healthStatus.otherIllnesses}
                          onChange={e => updateNested('healthStatus', 'otherIllnesses', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                          placeholder="Ваш ответ"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Ден соолук боюнча кошумча эскертүү</label>
                      <textarea 
                        value={formData.healthStatus.healthNotes}
                        onChange={e => updateNested('healthStatus', 'healthNotes', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors resize-none"
                        rows={3}
                      />
                   </div>
                </div>
              )}

              {activeTab === 6 && (
                <div className="flex flex-col gap-4">
                  <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Даярдык деңгээли / Уровень подготовки</label>
                  {[
                    'Beginner / Жаңыдан баштаган',
                    'Intermediate / Орточо',
                    'Advanced / Тажрыйбалуу'
                  ].map(opt => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormData({...formData, prepLevel: opt})}
                      className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${formData.prepLevel === opt ? 'bg-primary/20 border-primary text-white' : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'}`}
                    >
                      <span className="font-bold uppercase tracking-widest text-sm">{opt}</span>
                      {formData.prepLevel === opt && <ChevronRight size={20} />}
                    </button>
                  ))}
                </div>
              )}

              {activeTab === 7 && (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Тамактануу адаты / Привычки</label>
                        <input 
                          value={formData.nutrition.habits}
                          onChange={e => updateNested('nutrition', 'habits', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Суу ичүү / Потребление воды</label>
                        <input 
                          value={formData.nutrition.waterIntake}
                          onChange={e => updateNested('nutrition', 'waterIntake', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Диетанын түрү / Тип диеты</label>
                        <input 
                          value={formData.nutrition.dietType}
                          onChange={e => updateNested('nutrition', 'dietType', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Зыяндуу адаттар / Другое</label>
                        <input 
                          value={formData.nutrition.harmfulHabits}
                          onChange={e => updateNested('nutrition', 'harmfulHabits', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors"
                        />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Тамактануу боюнча кошумча эскертүү</label>
                      <textarea 
                        value={formData.nutrition.additionalNotes}
                        onChange={e => updateNested('nutrition', 'additionalNotes', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors resize-none"
                        rows={3}
                      />
                   </div>
                </div>
              )}

              {activeTab === 8 && (
                <div className="space-y-6">
                   <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Сиздин каалооңуз / Желания</label>
                    <textarea 
                      value={formData.additionalInfo.clientWishes}
                      onChange={e => updateNested('additionalInfo', 'clientWishes', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors resize-none"
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Өзгөчө муктаждыктар / Спец. потребности</label>
                    <textarea 
                      value={formData.additionalInfo.specialNeeds}
                      onChange={e => updateNested('additionalInfo', 'specialNeeds', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors resize-none"
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Кошумча комментарий / Дополнительно</label>
                    <textarea 
                      value={formData.additionalInfo.extraComments}
                      onChange={e => updateNested('additionalInfo', 'extraComments', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-primary outline-none transition-colors resize-none"
                      rows={2}
                    />
                  </div>
                </div>
              )}

            </motion.div>
          </form>

          {/* Navigation Buttons */}
          <div className="mt-auto pt-10 border-t border-white/5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setActiveTab(prev => Math.max(0, prev - 1))}
              disabled={activeTab === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all ${activeTab === 0 ? 'opacity-20 cursor-not-allowed text-white/40' : 'bg-white/5 text-white hover:bg-white/10'}`}
            >
              <ChevronLeft size={16} /> Назад
            </button>

            {activeTab < SECTIONS.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveTab(prev => Math.min(SECTIONS.length - 1, prev + 1))}
                className="flex items-center gap-2 px-8 py-3 bg-white/10 text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-primary transition-all border border-white/10"
              >
                Далее <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={saving}
                className={`flex items-center gap-2 px-10 py-3 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95 ${saving ? 'opacity-50 cursor-wait' : ''}`}
              >
                {saving ? 'Сохранение...' : (
                  <>
                    <Save size={16} /> {formData.updatedAt ? 'Обновить' : 'Сохранить'}
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
