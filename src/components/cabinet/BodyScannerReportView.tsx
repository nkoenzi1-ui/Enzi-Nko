import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2, 
  Ban, 
  Activity, 
  Apple, 
  Calendar, 
  Printer, 
  FileText,
  User,
  Ruler,
  Weight
} from 'lucide-react';

interface BodyScannerReportViewProps {
  report: any;
  onPrint?: () => void;
  onReset?: () => void;
}

export default function BodyScannerReportView({ report, onPrint, onReset }: BodyScannerReportViewProps) {
  const analysis = report.analysis;
  
  const getBodyTypeDetails = (type: string) => {
    const types: any = {
      'Skinny': { label: 'Худощавый', color: 'text-blue-400', bg: 'bg-blue-400/10' },
      'Normal': { label: 'Нормальный', color: 'text-green-400', bg: 'bg-green-400/10' },
      'Overweight': { label: 'Лишний вес', color: 'text-red-400', bg: 'bg-red-400/10' },
      'Muscular': { label: 'Мышечный', color: 'text-primary', bg: 'bg-primary/10' },
      'Skinny-fat': { label: 'Skinny-fat', color: 'text-orange-400', bg: 'bg-orange-400/10' },
    };
    return types[type] || { label: type, color: 'text-white', bg: 'bg-white/10' };
  };

  const bodyType = getBodyTypeDetails(analysis.bodyType);

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-primary/20 text-primary text-[10px] font-black uppercase tracking-widest rounded-full border border-primary/30">
              AI Report #{report.id?.slice(0, 8)}
            </span>
            <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest">
              {new Date(report.createdAt).toLocaleDateString()}
            </span>
          </div>
          <h2 className="text-4xl font-black uppercase tracking-tighter">AI Анализ <span className="text-primary italic">тела</span></h2>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onPrint}
            className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            <Printer size={14} /> Печать / PDF
          </button>
          <button 
            onClick={onReset}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white/60 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all"
          >
             Новый анализ
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Summary & Stats */}
        <div className="lg:col-span-1 space-y-8">
          <div className={`glass-card p-8 border-l-4 ${bodyType.color.replace('text', 'border')}`}>
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4 flex items-center gap-2">
              <User size={14} /> Тип телосложения
            </h3>
            <div className={`inline-block px-4 py-2 ${bodyType.bg} ${bodyType.color} rounded-xl font-black uppercase italic tracking-wider text-lg mb-4`}>
              {bodyType.label}
            </div>
            <p className="text-white/80 text-sm leading-relaxed italic">
              "{analysis.summary}"
            </p>
          </div>

          <div className="glass-card p-8">
             <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6 flex items-center gap-2">
               <Activity size={14} /> Метрики
             </h3>
             <div className="space-y-4">
                {[
                  { label: 'Рост', val: `${report.height} см`, icon: Ruler },
                  { label: 'Вес', val: `${report.weight} кг`, icon: Weight },
                  { label: 'Осанка', val: analysis.posture, icon: ShieldCheck }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-3 text-white/40 text-[10px] uppercase font-bold tracking-widest">
                       <item.icon size={12} className="text-primary" />
                       {item.label}
                    </div>
                    <div className="text-sm font-bold text-white uppercase italic">{item.val}</div>
                  </div>
                ))}
             </div>
          </div>

          <div className="glass-card p-6 border-red-500/20 bg-red-500/5">
             <h3 className="text-[10px] font-black uppercase tracking-widest text-red-400 mb-4 flex items-center gap-2">
               <Ban size={14} /> Что нельзя делать
             </h3>
             <ul className="space-y-3">
               {analysis.whatNotToDo.map((item: string, i: number) => (
                 <li key={i} className="flex gap-3 text-xs text-white/80">
                   <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                   {item}
                 </li>
               ))}
             </ul>
          </div>
        </div>

        {/* Right Column: Key Details */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="glass-card p-8 bg-green-500/5 border-green-500/20">
                <h3 className="text-xs font-black uppercase tracking-widest text-green-400 mb-6 flex items-center gap-2">
                  <TrendingUp size={16} /> Сильные стороны
                </h3>
                <ul className="space-y-4">
                  {analysis.strengths.map((s: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-white/90">
                      <CheckCircle2 size={16} className="text-green-500" />
                      {s}
                    </li>
                  ))}
                </ul>
             </div>
             <div className="glass-card p-8 bg-orange-500/5 border-orange-500/20">
                <h3 className="text-xs font-black uppercase tracking-widest text-orange-400 mb-6 flex items-center gap-2">
                  <TrendingDown size={16} /> Зоны для улучшения
                </h3>
                <ul className="space-y-4">
                  {analysis.weaknesses.map((w: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-white/90">
                      <div className="w-4 h-4 rounded-full border border-orange-500 flex items-center justify-center text-[10px]">!</div>
                      {w}
                    </li>
                  ))}
                </ul>
             </div>
          </div>

          <div className="glass-card p-8">
             <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-8 flex items-center gap-2">
               <Apple size={16} /> Рекомендации по питанию
             </h3>
             <div className="bg-white/5 p-6 rounded-2xl border border-white/5 leading-relaxed text-sm text-white/80">
               {analysis.nutrition}
             </div>
          </div>

          <div className="glass-card p-8">
             <h3 className="text-xs font-black uppercase tracking-widest text-secondary mb-8 flex items-center gap-2">
               <Calendar size={16} /> Тренировочный план
             </h3>
             <div className="bg-white/5 p-6 rounded-2xl border border-white/5 leading-relaxed text-sm text-white/80">
               {analysis.workoutPlan}
             </div>
          </div>

          <div className="glass-card p-10 bg-gradient-to-tr from-primary/10 to-transparent border-primary/20">
             <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-4">Заключение тренера</h3>
             <p className="text-xl font-black uppercase italic tracking-tight leading-snug">
               "{analysis.trainerConclusion}"
             </p>
             {report.trainerComment && (
               <div className="mt-8 pt-8 border-t border-white/10">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Комментарий тренера DOSTUC:</h4>
                 <p className="text-sm italic text-primary">{report.trainerComment}</p>
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Safety Disclaimer */}
      <div className="text-center py-10 opacity-30">
        <p className="text-[10px] uppercase font-bold tracking-[0.3em]">
          AI Body Scanner © Professional Fitness Analysis - Not a Medical Statement
        </p>
      </div>
    </div>
  );
}
