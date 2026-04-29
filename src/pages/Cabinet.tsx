import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAdmin } from '../context/AdminContext';
import { signInWithGoogle, auth, db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { LogOut, User, ClipboardList, CheckCircle2, FileText, ArrowLeft, Scan, Brain } from 'lucide-react';
import DiagnosticForm from '../components/cabinet/DiagnosticForm';
import DiagnosticA4 from '../components/cabinet/DiagnosticA4';
import BodyScannerForm from '../components/cabinet/BodyScannerForm';
import BodyScannerReportView from '../components/cabinet/BodyScannerReportView';
import BodyScannerA4 from '../components/cabinet/BodyScannerA4';
import { analyzeBody } from '../services/aiScannerService';
import { collection, query, where, orderBy, limit, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Cabinet() {
  const { user, loading } = useAdmin();
  const [submitted, setSubmitted] = useState(false);
  const [view, setView] = useState<'form' | 'a4' | 'scanner_a4'>('form');
  const [activeTab, setActiveTab] = useState<'diagnostic' | 'scanner'>('diagnostic');
  const [diagnosticData, setDiagnosticData] = useState<any>(null);
  const [scannerReport, setScannerReport] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (user) {
      loadDiagnosticData();
      loadScannerReport();
    }
  }, [user]);

  const loadDiagnosticData = async () => {
    if (!user) return;
    const docRef = doc(db, 'diagnostics', user.uid);
    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setDiagnosticData(docSnap.data());
      }
    } catch (error) {
      console.error("Diagnostic Fetch Error:", error);
    }
  };

  const loadScannerReport = async () => {
    if (!user) return;
    const q = query(
      collection(db, 'scanner_reports'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(1)
    );
    try {
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        setScannerReport({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() });
      }
    } catch (error) {
      console.error("Scanner Fetch Error:", error);
    }
  };

  const handleAnalyze = async (data: any) => {
    if (!user) return;
    setIsAnalyzing(true);
    try {
      const analysisResult = await analyzeBody(data);
      
      const reportData = {
        userId: user.uid,
        name: data.name,
        age: data.age,
        gender: data.gender,
        height: data.height,
        weight: data.weight,
        goal: data.goal,
        experience: data.experience,
        healthNotes: data.healthNotes,
        photos: data.photos,
        analysis: analysisResult,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const docRef = await addDoc(collection(db, 'scanner_reports'), reportData);
      setScannerReport({ id: docRef.id, ...reportData });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error("Scanner Error:", error);
      alert("Ошибка при анализе тела. Пожалуйста, попробуйте еще раз.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (view === 'a4' && diagnosticData) {
    return <DiagnosticA4 data={diagnosticData} onBack={() => setView('form')} />;
  }

  if (view === 'scanner_a4' && scannerReport) {
    return <BodyScannerA4 data={scannerReport} onBack={() => setView('form')} />;
  }

  return (
    <div className="min-h-screen bg-dark text-white font-sans selection:bg-primary selection:text-white overflow-hidden relative">
      <Navbar />
      
      {/* Background elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[120px] rounded-full"></div>
      </div>

      <main className="relative z-10 pt-32 pb-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {!user ? (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl mx-auto text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-tr from-primary to-secondary rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-primary/20 rotate-12">
                <User size={40} className="text-white -rotate-12" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
                Личный <span className="text-primary italic">кабинет</span>
              </h1>
              <p className="text-white/60 text-lg mb-10 leading-relaxed">
                Войдите через Google, чтобы заполнить анкету здоровья, отслеживать свои результаты и получать персональные рекомендации от тренеров.
              </p>
              <button
                onClick={signInWithGoogle}
                className="group relative px-10 py-5 bg-white text-black font-display font-black uppercase tracking-widest rounded-2xl overflow-hidden shadow-2xl transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <span className="relative flex items-center gap-3">
                  Войти через Google
                </span>
              </button>
            </motion.div>
          ) : (
            <div className="space-y-12">
              {/* Cabinet Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-4 mb-4"
                  >
                    <img 
                      src={user.photoURL || ''} 
                      alt={user.displayName || 'User'} 
                      className="w-16 h-16 rounded-2xl border-2 border-primary border-p-2 p-1"
                    />
                    <div>
                      <h2 className="text-xl font-black uppercase tracking-tight text-white">{user.displayName}</h2>
                      <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{user.email}</p>
                    </div>
                  </motion.div>
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl md:text-6xl font-black uppercase tracking-tighter"
                  >
                    Личный <span className="text-primary italic">кабинет</span>
                  </motion.h1>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3"
                >
                  {diagnosticData && activeTab === 'diagnostic' && (
                    <button 
                      onClick={() => setView('a4')}
                      className="flex items-center gap-2 px-6 py-3 bg-primary text-white border border-primary rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-transparent hover:text-primary transition-all active:scale-95 shadow-lg shadow-primary/20"
                    >
                      <FileText size={14} /> Печать Анкеты
                    </button>
                  )}
                  {scannerReport && activeTab === 'scanner' && (
                    <button 
                      onClick={() => setView('scanner_a4')}
                      className="flex items-center gap-2 px-6 py-3 bg-primary text-white border border-primary rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-transparent hover:text-primary transition-all active:scale-95 shadow-lg shadow-primary/20"
                    >
                      <FileText size={14} /> Печать Сканера
                    </button>
                  )}
                  <button 
                    onClick={() => auth.signOut()}
                    className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all"
                  >
                    <LogOut size={14} /> Выйти
                  </button>
                </motion.div>
              </div>

              {/* Tabs Switcher */}
              <div className="flex p-1 bg-white/5 rounded-2xl w-full max-w-md mx-auto">
                <button
                  onClick={() => setActiveTab('diagnostic')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'diagnostic' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-white/40 hover:text-white/60'}`}
                >
                  <ClipboardList size={14} /> Анкета
                </button>
                <button
                  onClick={() => setActiveTab('scanner')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'scanner' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-white/40 hover:text-white/60'}`}
                >
                  <Scan size={14} /> AI Сканер
                </button>
              </div>

              {/* Success Message overlay */}
              <AnimatePresence>
                {submitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-green-500/20 border border-green-500/50 p-6 rounded-3xl flex items-center justify-between gap-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
                        <CheckCircle2 size={24} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-black uppercase tracking-tight text-white">Данные успешно сохранены!</h3>
                        <p className="text-white/60 text-sm">Ваша диагностическая карта обновлена. Тренер скоро изучит её.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                       <button 
                         onClick={() => {
                           setSubmitted(false);
                           setView('a4');
                         }}
                         className="px-6 py-3 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-transform"
                       >
                         Посмотреть A4
                       </button>
                       <button 
                         onClick={() => setSubmitted(false)}
                         className="px-6 py-3 bg-green-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest active:scale-95 transition-transform"
                       >
                         Понятно
                       </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Content Areas */}
              <AnimatePresence mode="wait">
                {activeTab === 'diagnostic' ? (
                  <motion.div
                    key="diagnostic"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    className="space-y-8"
                  >
                    <div className="mb-4 flex items-center justify-between">
                       <div className="flex items-center gap-2 text-white/40 uppercase font-display text-[10px] tracking-[0.3em] font-bold">
                          <ClipboardList size={14} className="text-primary" />
                          Анкета клиента
                       </div>
                       <div className="text-xs text-white/20 italic">Пожалуйста, заполните все разделы максимально точно</div>
                    </div>
                    <DiagnosticForm userId={user.uid} onSuccess={() => {
                      setSubmitted(true);
                      loadDiagnosticData();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="scanner"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    className="space-y-12"
                  >
                    {!scannerReport || isAnalyzing ? (
                      <div className="space-y-8 text-center max-w-2xl mx-auto">
                        <div className="w-20 h-20 bg-primary/10 rounded-3xl mx-auto flex items-center justify-center border border-primary/20">
                          <Brain className="text-primary animate-pulse" size={32} />
                        </div>
                        <div>
                          <h2 className="text-3xl font-black uppercase tracking-tight mb-4 italic">Интеллектуальный <span className="text-primary">AI Сканер</span></h2>
                          <p className="text-white/60 leading-relaxed text-sm">
                            Проанализируйте свое тело с помощью искусственного интеллекта. Загрузите 4 фотографии, и наш AI даст персональные рекомендации по тренировкам и питанию.
                          </p>
                        </div>
                        <BodyScannerForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
                      </div>
                    ) : (
                      <BodyScannerReportView 
                        report={scannerReport} 
                        onPrint={() => setView('scanner_a4')}
                        onReset={() => setScannerReport(null)}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

