import React from 'react';
import { Printer, ArrowLeft } from 'lucide-react';

interface BodyScannerA4Props {
  data: any;
  onBack?: () => void;
}

export default function BodyScannerA4({ data, onBack }: BodyScannerA4Props) {
  const analysis = data.analysis;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 print:p-0 print:bg-white text-black">
      {/* Controls */}
      <div className="max-w-[210mm] mx-auto mb-8 flex justify-between items-center print:hidden">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Назад
        </button>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:scale-105 transition-all"
        >
          <Printer size={16} /> Печать / PDF
        </button>
      </div>

      {/* A4 Sheet */}
      <div className="a4-sheet mx-auto bg-white shadow-2xl p-[20mm] font-serif relative">
         <div className="flex justify-between items-start border-b-2 border-black pb-8 mb-10">
            <div>
               <h1 className="text-4xl font-black uppercase tracking-tighter mb-1 font-sans">DOSTUC</h1>
               <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-60 font-sans">AI Body Scanner Report</p>
            </div>
            <div className="text-right">
               <h2 className="text-xl font-black uppercase mb-1">Анализ тела</h2>
               <p className="text-xs italic opacity-80">Сгенерировано AI помощником</p>
            </div>
         </div>

         {/* Client Info */}
         <div className="grid grid-cols-2 gap-10 mb-10 pb-10 border-b border-gray-100 italic font-medium">
            <div className="space-y-4">
               <div className="border-b border-gray-100 pb-1">
                  <span className="text-[10px] uppercase font-bold opacity-40 block mb-1">Клиент</span>
                  <span className="text-lg">{data.name}</span>
               </div>
               <div className="flex gap-6">
                  <div className="flex-1 border-b border-gray-100 pb-1">
                     <span className="text-[10px] uppercase font-bold opacity-40 block mb-1">Возраст</span>
                     <span>{data.age} лет</span>
                  </div>
                  <div className="flex-1 border-b border-gray-100 pb-1">
                     <span className="text-[10px] uppercase font-bold opacity-40 block mb-1">Дата</span>
                     <span>{new Date(data.createdAt).toLocaleDateString()}</span>
                  </div>
               </div>
            </div>
            <div className="space-y-4">
               <div className="flex gap-6">
                  <div className="flex-1 border-b border-gray-100 pb-1">
                     <span className="text-[10px] uppercase font-bold opacity-40 block mb-1">Рост / Вес</span>
                     <span>{data.height} см / {data.weight} кг</span>
                  </div>
                  <div className="flex-1 border-b border-gray-100 pb-1">
                     <span className="text-[10px] uppercase font-bold opacity-40 block mb-1">Тип тела</span>
                     <span className="font-bold">{analysis.bodyType}</span>
                  </div>
               </div>
               <div className="border-b border-gray-100 pb-1">
                  <span className="text-[10px] uppercase font-bold opacity-40 block mb-1">Основная цель</span>
                  <span>{data.goal}</span>
               </div>
            </div>
         </div>

         {/* Main Content */}
         <div className="grid grid-cols-2 gap-12 mb-10">
            <div className="space-y-8">
               <section>
                  <h3 className="scanner-section-title">Сильные стороны</h3>
                  <ul className="mt-4 space-y-2 text-sm italic">
                     {analysis.strengths.map((s: string, i: number) => (
                        <li key={i}>• {s}</li>
                     ))}
                  </ul>
               </section>
               <section>
                  <h3 className="scanner-section-title">Зоны роста</h3>
                  <ul className="mt-4 space-y-2 text-sm italic">
                     {analysis.weaknesses.map((w: string, i: number) => (
                        <li key={i}>• {w}</li>
                     ))}
                  </ul>
               </section>
               <section>
                  <h3 className="scanner-section-title">Запреты</h3>
                  <ul className="mt-4 space-y-2 text-sm italic text-red-600">
                     {analysis.whatNotToDo.map((item: string, i: number) => (
                        <li key={i}>• {item}</li>
                     ))}
                  </ul>
               </section>
            </div>

            <div className="space-y-8">
               <section>
                  <h3 className="scanner-section-title">Питание</h3>
                  <p className="mt-4 text-sm leading-relaxed italic">{analysis.nutrition}</p>
               </section>
               <section>
                  <h3 className="scanner-section-title">Тренировки</h3>
                  <p className="mt-4 text-sm leading-relaxed italic">{analysis.workoutPlan}</p>
               </section>
            </div>
         </div>

         <div className="mb-10 bg-gray-50 p-8 rounded-xl border-l-4 border-primary italic leading-relaxed text-lg">
            "{analysis.trainerConclusion}"
         </div>

         {data.trainerComment && (
           <div className="mb-10 p-6 border-2 border-dashed border-gray-200 rounded-lg">
              <h4 className="text-[10px] uppercase font-black mb-2 opacity-40">Комментарий тренера:</h4>
              <p className="text-sm italic">{data.trainerComment}</p>
           </div>
         )}

         <div className="mt-20 flex justify-between pt-10 border-t border-gray-200">
            <div className="text-center w-60">
               <div className="h-10 border-b border-black mb-2" />
               <p className="text-[10px] uppercase font-black">AI Аналитик DOSTUC</p>
            </div>
            <div className="text-center w-60">
               <div className="h-10 border-b border-black mb-2" />
               <p className="text-[10px] uppercase font-black">Подпись клиента</p>
            </div>
         </div>

         <div className="absolute bottom-6 left-0 w-full text-center text-[7px] uppercase tracking-[0.4em] opacity-30">
            Этот отчет носит рекомендательный характер. Проконсультируйтесь с врачом перед началом занятий.
         </div>
      </div>

      <style>{`
        .a4-sheet {
          width: 210mm;
          min-height: 297mm;
        }
        .scanner-section-title {
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          border-left: 3px solid #000;
          padding-left: 10px;
          line-height: 1;
        }
        @media print {
          @page { size: A4; margin: 0; }
          body { background: white !important; }
          .a4-sheet { width: 100%; height: 100%; box-shadow: none; margin: 0; }
        }
      `}</style>
    </div>
  );
}
