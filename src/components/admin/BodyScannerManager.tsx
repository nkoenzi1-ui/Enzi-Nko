import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Search, Trash2, Calendar, User, ChevronRight, Activity, Brain, Printer, Save, Edit2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BodyScannerReportView from '../cabinet/BodyScannerReportView';
import BodyScannerA4 from '../cabinet/BodyScannerA4';

export default function BodyScannerManager() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [showPrint, setShowPrint] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editComment, setEditComment] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'scanner_reports'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setReports(data);
      setLoading(false);

      if (selectedReport) {
        const updated = data.find(r => r.id === selectedReport.id);
        if (updated) setSelectedReport(updated);
      }
    }, (error) => {
      console.error("Scanner Reports Listen Error:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [selectedReport?.id]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Вы уверены, что хотите удалить этот отчет?')) {
      await deleteDoc(doc(db, 'scanner_reports', id));
      if (selectedReport?.id === id) setSelectedReport(null);
    }
  };

  const handleSaveComment = async () => {
    if (!selectedReport) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'scanner_reports', selectedReport.id), {
        trainerComment: editComment,
        updatedAt: new Date().toISOString()
      });
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert('Ошибка при сохранении комментария');
    } finally {
      setSaving(false);
    }
  };

  const filteredReports = reports.filter(r => 
    r.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.userId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-gray-500 font-display uppercase tracking-widest text-center py-20">Загрузка отчетов...</div>;

  if (showPrint && selectedReport) {
    return (
      <div className="fixed inset-0 z-[100] bg-white overflow-auto">
        <BodyScannerA4 data={selectedReport} onBack={() => setShowPrint(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight">AI Сканер <span className="text-primary italic">Отчеты</span></h2>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">Управление анализами тела клиентов</p>
        </div>
        <div className="relative group w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Поиск по имени или ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-primary transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reports List */}
        <div className="lg:col-span-1 space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredReports.length === 0 ? (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
              <Brain className="mx-auto text-white/10 mb-4" size={40} />
              <p className="text-white/40 text-xs uppercase font-bold tracking-widest">Отчеты не найдены</p>
            </div>
          ) : (
            filteredReports.map(report => (
              <motion.div
                key={report.id}
                onClick={() => setSelectedReport(report)}
                whileHover={{ x: 4 }}
                className={`p-5 rounded-2xl border transition-all cursor-pointer group relative ${selectedReport?.id === report.id ? 'bg-primary/20 border-primary shadow-lg shadow-primary/10' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${selectedReport?.id === report.id ? 'bg-primary text-white' : 'bg-white/10 text-white/40'}`}>
                    <User size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-white truncate">{report.name}</h4>
                    <div className="flex items-center gap-2 text-[10px] text-white/40 uppercase font-bold tracking-widest mt-1">
                      <Calendar size={10} className="text-primary" />
                      {new Date(report.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button 
                    onClick={(e) => handleDelete(report.id, e)}
                    className="p-2 text-white/20 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                  <ChevronRight size={16} className={`transition-transform ${selectedReport?.id === report.id ? 'text-primary' : 'text-white/10'}`} />
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Selected Report Detail */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedReport ? (
              <motion.div
                key={selectedReport.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <div className="glass-card p-10 relative overflow-hidden">
                   {/* Actions Header */}
                   <div className="flex justify-between items-start mb-10 pb-6 border-b border-white/10">
                      <div>
                        <h3 className="text-2xl font-black uppercase tracking-tight">{selectedReport.name}</h3>
                        <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mt-1">Отчет сканера #{selectedReport.id.slice(0, 8)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                         <button 
                           onClick={() => setShowPrint(true)}
                           className="p-3 bg-white text-black rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg"
                         >
                           <Printer size={18} />
                         </button>
                         <button 
                           onClick={() => setSelectedReport(null)}
                           className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all"
                         >
                           <X size={18} />
                         </button>
                      </div>
                   </div>

                   {/* Trainer Comments Section */}
                   <div className="mb-10 bg-primary/5 border border-primary/20 rounded-3xl p-8">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                           <Edit2 size={14} /> Рекомендация тренера
                        </h4>
                        {!isEditing ? (
                          <button 
                            onClick={() => {
                              setEditComment(selectedReport.trainerComment || '');
                              setIsEditing(true);
                            }}
                            className="text-[10px] bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest hover:scale-105 transition-all"
                          >
                            Изменить
                          </button>
                        ) : (
                          <div className="flex gap-2">
                            <button onClick={() => setIsEditing(false)} className="text-[10px] text-white/40 uppercase font-black px-3 py-1">Отмена</button>
                            <button 
                              onClick={handleSaveComment}
                              disabled={saving}
                              className="text-[10px] bg-green-500 text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest flex items-center gap-2"
                            >
                              {saving ? '...' : <><Save size={12} /> Сохранить</>}
                            </button>
                          </div>
                        )}
                      </div>
                      {isEditing ? (
                        <textarea
                          value={editComment}
                          onChange={(e) => setEditComment(e.target.value)}
                          placeholder="Добавьте персональный совет или подтвердите AI рекомендации..."
                          className="w-full bg-black/40 border border-primary/30 rounded-2xl p-6 text-sm text-white focus:border-primary outline-none min-h-[120px] resize-none"
                        />
                      ) : (
                        <p className="text-sm italic text-white/80 leading-relaxed">
                          {selectedReport.trainerComment || "Тренер еще не оставил комментарий. Нажмите 'Изменить', чтобы добавить персональную рекомендацию."}
                        </p>
                      )}
                   </div>

                   {/* Display the full report view inside admin for preview */}
                   <div className="bg-black/20 rounded-3xl p-1 overflow-hidden">
                      <div className="transform scale-[0.8] origin-top -mb-[20%]">
                        <BodyScannerReportView report={selectedReport} />
                      </div>
                   </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-[600px] flex flex-col items-center justify-center text-center p-12 bg-white/5 rounded-[40px] border border-dashed border-white/10">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8">
                  <Activity size={48} className="text-white/10" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight text-white/40 mb-2">Отчет не выбран</h3>
                <p className="text-white/20 text-sm max-w-xs">Выберите клиента из списка слева, чтобы просмотреть результаты сканирования и оставить рекомендации.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
