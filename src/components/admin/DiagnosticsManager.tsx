import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Search, Trash2, Calendar, User, ChevronRight, Activity, Ruler, Printer, Save, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import DiagnosticA4 from '../cabinet/DiagnosticA4';

export default function DiagnosticsManager() {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [showPrint, setShowPrint] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'diagnostics'), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setRecords(data);
      setLoading(false);
      
      if (selectedRecord) {
        const updated = data.find(r => r.id === selectedRecord.id);
        if (updated) setSelectedRecord(updated);
      }
    }, (error) => {
      console.error("Diagnostics Listen Error:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [selectedRecord?.id]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Вы уверены, что хотите удалить эту анкету?')) {
      await deleteDoc(doc(db, 'diagnostics', id));
      if (selectedRecord?.id === id) setSelectedRecord(null);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedRecord) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'diagnostics', selectedRecord.id), {
        trainerNotes: editNotes,
        updatedAt: serverTimestamp()
      });
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert('Ошибка при сохранении заметок');
    } finally {
      setSaving(false);
    }
  };

  const filteredRecords = records.filter(r => 
    r.fio?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.phone?.includes(searchTerm)
  );

  if (loading) return <div className="text-gray-500 font-display uppercase tracking-widest text-center py-20">Загрузка данных...</div>;

  if (showPrint && selectedRecord) {
    return (
      <div className="fixed inset-0 z-[100] bg-dark overflow-auto">
        <DiagnosticA4 data={selectedRecord} onBack={() => setShowPrint(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-glow-purple">Диагностика клиентов</h2>
          <p className="text-white/60 text-sm mt-1">Просмотр и управление анкетами здоровья</p>
        </div>
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-primary outline-none transition-all"
            placeholder="Поиск по ФИО или номеру..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* List */}
        <div className="xl:col-span-1 space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-10 glass-card">
               <p className="text-white/20 uppercase font-bold text-xs tracking-widest">Анкеты не найдены</p>
            </div>
          ) : (
            filteredRecords.map((record) => (
              <button
                key={record.id}
                onClick={() => setSelectedRecord(record)}
                className={`w-full text-left glass-card p-5 transition-all group relative overflow-hidden ${selectedRecord?.id === record.id ? 'border-primary ring-1 ring-primary/30' : 'hover:border-white/20'}`}
              >
                {selectedRecord?.id === record.id && <div className="absolute left-0 top-0 w-1 h-full bg-primary" />}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                      <User size={20} className={selectedRecord?.id === record.id ? 'text-primary' : 'text-gray-500'} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white leading-tight">{record.fio}</h3>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">{record.phone || 'Нет номера'}</p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => handleDelete(record.id, e)}
                    className="p-2 text-white/20 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex items-center gap-4 text-[10px] text-white/60 font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-primary" />
                    {record.updatedAt?.toDate ? record.updatedAt.toDate().toLocaleDateString() : 'Недавно'}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Activity size={12} className="text-secondary" />
                    {record.prepLevel || 'Начинающий'}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Details Area */}
        <div className="xl:col-span-2">
          <AnimatePresence mode="wait">
            {selectedRecord ? (
              <motion.div
                key={selectedRecord.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-card p-0 overflow-hidden"
              >
                <div className="bg-white/5 p-8 border-b border-white/5 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight">{selectedRecord.fio}</h3>
                    <p className="text-primary text-xs font-bold uppercase tracking-[0.2em] mt-1">Анкета клиента #{selectedRecord.id.slice(0, 8)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <button
                       onClick={() => setShowPrint(true)}
                       className="p-3 bg-primary text-white rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
                       title="Печать A4"
                     >
                       <Printer size={18} />
                     </button>
                     <div className="hidden sm:flex gap-4 border-l border-white/10 pl-4">
                        <div className="text-right">
                           <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Пол</div>
                           <div className="text-sm font-bold">{selectedRecord.gender || '—'}</div>
                        </div>
                        <div className="text-right border-l border-white/10 pl-4">
                           <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Рост/Вес</div>
                           <div className="text-sm font-bold">{selectedRecord.height}см / {selectedRecord.weight}кг</div>
                        </div>
                     </div>
                  </div>
                </div>

                <div className="p-8 space-y-10 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {/* Grid Sections */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <section>
                      <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary mb-6">
                        <Ruler size={14} /> 2. Замеры тела
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(selectedRecord.measurements || {}).map(([key, val]: [string, any]) => (
                          <div key={key} className="bg-white/5 p-3 rounded-xl border border-white/5">
                            <div className="text-[9px] text-white/40 uppercase font-bold tracking-widest mb-1">{key}</div>
                            <div className="text-sm font-bold text-white">{val || '—'} см</div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-secondary mb-6">
                        <Activity size={14} /> 3. Показатели тела
                      </h4>
                      <div className="space-y-3">
                         {Object.entries(selectedRecord.indicators || {}).map(([key, val]: [string, any]) => (
                           <div key={key} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                             <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">{key}</span>
                             <span className="text-sm font-bold">{val || '—'}</span>
                           </div>
                         ))}
                      </div>
                    </section>
                  </div>

                  {/* 4. Goals */}
                  <section>
                    <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6">4. Определение цели</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-primary/10 border border-primary/20 p-5 rounded-2xl">
                         <div className="text-xs uppercase font-black mb-2 opacity-60">Зона жира</div>
                         <div className="text-lg font-black uppercase italic">{selectedRecord.goals?.fatArea || 'Не указано'}</div>
                      </div>
                      <div className="bg-secondary/10 border border-secondary/20 p-5 rounded-2xl">
                         <div className="text-xs uppercase font-black mb-2 opacity-60">Зона укрепления</div>
                         <div className="text-lg font-black uppercase italic">{selectedRecord.goals?.strengthArea || 'Не указано'}</div>
                      </div>
                    </div>
                  </section>

                  {/* 5-7. Status & Medical */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 col-span-1">
                      <h5 className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-3">5. Самочувствие</h5>
                      <div className="space-y-2 text-xs">
                        <p><span className="text-primary/60">Сон:</span> {selectedRecord.healthStatus?.sleep || '—'}</p>
                        <p><span className="text-primary/60">Дыхание:</span> {selectedRecord.healthStatus?.breathing || '—'}</p>
                      </div>
                    </div>
                    <div className="bg-white/5 p-5 rounded-2xl border border-white/5 col-span-2">
                       <h5 className="text-[10px] uppercase font-black tracking-widest text-red-400 mb-3">7. Состояние здоровья</h5>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${selectedRecord.medicalInfo?.bloodPressure ? 'bg-red-500' : 'bg-green-500'}`} />
                            <span className="text-xs">Давление: {selectedRecord.medicalInfo?.bloodPressure ? 'Да' : 'Нет'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${selectedRecord.medicalInfo?.backPain ? 'bg-red-500' : 'bg-green-500'}`} />
                            <span className="text-xs">Спина: {selectedRecord.medicalInfo?.backPain ? 'Да' : 'Нет'}</span>
                          </div>
                       </div>
                    </div>
                  </div>

                  {/* 8-10. Notes */}
                  <section className="space-y-6">
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-4">8. Дополнительно & Питание</h4>
                      <p className="text-sm bg-white/5 p-4 rounded-xl border border-white/5 text-white/80 italic">
                        {selectedRecord.nutrition?.habits || '—'} | {selectedRecord.nutrition?.dietType || '—'}
                      </p>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-secondary">9. Заметки тренера</h4>
                        {!isEditing ? (
                          <button 
                            onClick={() => {
                              setEditNotes(typeof selectedRecord.trainerNotes === 'string' ? selectedRecord.trainerNotes : JSON.stringify(selectedRecord.trainerNotes || ''));
                              setIsEditing(true);
                            }}
                            className="flex items-center gap-2 p-2 hover:bg-white/5 rounded-lg text-secondary transition-all"
                          >
                            <Edit2 size={14} /> <span className="text-[10px] font-bold uppercase tracking-widest">Редактировать</span>
                          </button>
                        ) : (
                          <div className="flex gap-2">
                            <button 
                              onClick={() => setIsEditing(false)}
                              className="px-3 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all"
                            >
                              Отмена
                            </button>
                            <button 
                              onClick={handleSaveNotes}
                              disabled={saving}
                              className="flex items-center gap-2 px-3 py-1 bg-secondary text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95"
                            >
                              {saving ? '...' : <><Save size={12} /> Сохранить</>}
                            </button>
                          </div>
                        )}
                      </div>
                      
                      {isEditing ? (
                        <textarea
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          className="w-full bg-white/5 border border-secondary/30 rounded-xl p-4 text-sm text-white/90 focus:border-secondary outline-none transition-all resize-none font-serif leading-relaxed"
                          rows={6}
                          placeholder="Введите рекомендации, план тренировок или общие наблюдения..."
                        />
                      ) : (
                        <p className="text-sm bg-white/10 p-6 rounded-2xl border border-white/10 text-white shadow-inner font-serif leading-relaxed italic border-l-4 border-l-secondary">
                          {typeof selectedRecord.trainerNotes === 'string' ? selectedRecord.trainerNotes : 'Нет заметок. Нажмите редактировать, чтобы добавить.'}
                        </p>
                      )}
                    </div>
                  </section>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-40 glass-card">
                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mb-6">
                  <ChevronRight size={40} className="text-white/10" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-2">Выберите анкету</h3>
                <p className="text-white/40 text-sm max-w-xs uppercase tracking-widest font-bold">Выберите клиента из списка слева, чтобы увидеть подробную диагностику</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
