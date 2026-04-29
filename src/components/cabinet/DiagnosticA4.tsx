import React from 'react';
import { Printer, Download, ArrowLeft } from 'lucide-react';

interface DiagnosticA4Props {
  data: any;
  onBack?: () => void;
}

export default function DiagnosticA4({ data, onBack }: DiagnosticA4Props) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 print:p-0 print:bg-white">
      {/* Controls - Hidden on print */}
      <div className="max-w-[210mm] mx-auto mb-8 flex justify-between items-center print:hidden">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Назад
        </button>
        <div className="flex gap-4">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:scale-105 transition-all"
          >
            <Printer size={16} /> Печать / PDF
          </button>
        </div>
      </div>

      {/* A4 Sheet */}
      <div className="a4-sheet mx-auto bg-white shadow-2xl overflow-hidden print:shadow-none print:mx-0 relative">
        {/* Notebook Lines Texture Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] notebook-lines" />
        
        {/* Soft left margin line */}
        <div className="absolute left-[40px] top-0 bottom-0 w-[1px] bg-red-200 print:bg-red-100 hidden sm:block" />

        <div className="relative z-10 p-[15mm] md:p-[20mm] font-serif text-black leading-relaxed">
          {/* Header */}
          <div className="flex justify-between items-start border-b-2 border-black pb-6 mb-8 mt-4">
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tighter mb-1 font-sans">DOSTUC</h1>
              <p className="text-[10px] uppercase font-bold tracking-[0.3em] opacity-60 font-sans">Fitness & Health Center</p>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-black uppercase tracking-tight mb-1">Диагностикалык форма</h2>
              <p className="text-xs italic opacity-80">Клиенттин диагностикалык картасы</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 mb-8 font-handwriting">
             <div className="space-y-4">
                <div className="border-b border-gray-300 pb-1">
                   <span className="text-[10px] uppercase font-bold opacity-40 block">ФИО / Аты-жөнү:</span>
                   <span className="text-lg font-medium">{data.fio}</span>
                </div>
                <div className="flex gap-6">
                   <div className="border-b border-gray-300 pb-1 flex-1">
                      <span className="text-[10px] uppercase font-bold opacity-40 block">Жынысы / Пол:</span>
                      <span className="text-md">{data.gender}</span>
                   </div>
                   <div className="border-b border-gray-300 pb-1 flex-1">
                      <span className="text-[10px] uppercase font-bold opacity-40 block">Дата / Күнү:</span>
                      <span className="text-md">{data.date}</span>
                   </div>
                </div>
             </div>
             <div className="space-y-4">
                <div className="flex gap-4">
                   <div className="border-b border-gray-300 pb-1 flex-1">
                      <span className="text-[10px] uppercase font-bold opacity-40 block">Бою / Рост (см):</span>
                      <span className="text-md">{data.height}</span>
                   </div>
                   <div className="border-b border-gray-300 pb-1 flex-1">
                      <span className="text-[10px] uppercase font-bold opacity-40 block">Салмагы / Вес (кг):</span>
                      <span className="text-md">{data.weight}</span>
                   </div>
                </div>
                <div className="border-b border-gray-300 pb-1">
                   <span className="text-[10px] uppercase font-bold opacity-40 block">Телефон:</span>
                   <span className="text-md">{data.phone}</span>
                </div>
             </div>
          </div>

          {/* 2. Measurements */}
          <div className="mb-10">
            <h3 className="section-title">Дене өлчөмдөрү / Замеры тела</h3>
            <div className="grid grid-cols-4 gap-y-6 gap-x-8 mt-4 font-handwriting">
               {Object.entries({
                 chest: 'Көкүрөк / Грудь',
                 waist: 'Бел / Талия',
                 belly: 'Карын / Живот',
                 thigh: 'Сан / Бедро',
                 arm: 'Кол / Рука',
                 neck: 'Моюн / Шея',
                 calf: 'Балтыр / Икра',
                 wrist: 'Билек / Запястье'
               }).map(([key, label]) => (
                 <div key={key} className="border-b border-gray-200 pb-1">
                    <span className="text-[9px] uppercase font-bold opacity-40 block">{label}:</span>
                    <span className="text-md">{data.measurements?.[key] || '—'} см</span>
                 </div>
               ))}
            </div>
          </div>

          {/* 3 & 4 Indicators and Analysis */}
          <div className="grid grid-cols-2 gap-12 mb-10">
            <div>
               <h3 className="section-title">Көрсөткүчтөр / Показатели</h3>
               <div className="space-y-4 mt-4 font-handwriting">
                  {[
                    { label: 'BMI (индекс)', val: data.indicators?.bmi },
                    { label: 'Физ. абалы / Состояние', val: data.indicators?.condition },
                    { label: 'Май деңгээли / Жир (%)', val: data.indicators?.bodyFat },
                    { label: 'Жалпы баалоо / Оценка', val: data.indicators?.overallScore }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between border-b border-gray-100 pb-1">
                       <span className="text-[10px] uppercase font-bold opacity-50">{item.label}</span>
                       <span className="text-md">{item.val || '—'}</span>
                    </div>
                  ))}
               </div>
            </div>
            <div>
               <h3 className="section-title">Анализ / Зоны</h3>
               <div className="space-y-4 mt-4 font-handwriting">
                  <div className="border-b border-gray-100 pb-2">
                     <span className="text-[10px] uppercase font-bold opacity-50 block">Эң көп май топтолгон жер / Проблемная зона:</span>
                     <span className="text-md italic">{data.goals?.fatArea || '—'}</span>
                  </div>
                  <div className="border-b border-gray-100 pb-2">
                     <span className="text-[10px] uppercase font-bold opacity-50 block">Күчөтүү керек болгон жер / Укрепить:</span>
                     <span className="text-md italic">{data.goals?.strengthArea || '—'}</span>
                  </div>
               </div>
            </div>
          </div>

          {/* 5. Main Goal */}
          <div className="mb-10 bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-200">
             <h3 className="text-[10px] uppercase font-bold opacity-40 mb-2">Негизги максат / Основная цель:</h3>
             <div className="text-2xl font-black italic font-handwriting text-primary/80">{data.goals?.mainGoal || '—'}</div>
          </div>

          {/* 6. Health */}
          <div className="mb-10">
             <h3 className="section-title">Ден соолук абалы / Состояние здоровья</h3>
             <div className="grid grid-cols-2 gap-x-12 gap-y-6 mt-4 font-handwriting">
                <div className="space-y-3">
                   {['bloodPressure', 'backPain', 'jointPain', 'breathing'].map(key => (
                     <div key={key} className="flex justify-between border-b border-gray-100">
                        <span className="text-[10px] uppercase font-bold opacity-50">
                          {key === 'bloodPressure' ? 'Давление' : 
                           key === 'backPain' ? 'Спина' : 
                           key === 'jointPain' ? 'Суставы' : 'Дыхание'}
                        </span>
                        <span className="text-sm">{data.healthStatus?.[key] || 'Жок / Нет'}</span>
                     </div>
                   ))}
                </div>
                <div className="space-y-4">
                   <div className="border-b border-gray-100">
                      <span className="text-[10px] uppercase font-bold opacity-50 block">Уйку / Сон:</span>
                      <span className="text-sm">{data.healthStatus?.sleep || '—'}</span>
                   </div>
                   <div className="border-b border-gray-100">
                      <span className="text-[10px] uppercase font-bold opacity-50 block">Башка оорулар / Другое:</span>
                      <span className="text-sm">{data.healthStatus?.otherIllnesses || '—'}</span>
                   </div>
                </div>
             </div>
          </div>

          {/* 8. Nutrition */}
          <div className="mb-10">
             <h3 className="section-title">Тамактануу / Питание</h3>
             <div className="grid grid-cols-2 gap-8 mt-4 font-handwriting">
                <div className="space-y-2">
                   <p className="text-[9px] uppercase font-bold opacity-40">Кичине адаттар / Привычки:</p>
                   <p className="text-sm italic">{data.nutrition?.habits || '—'}</p>
                </div>
                <div className="space-y-2">
                   <p className="text-[9px] uppercase font-bold opacity-40">Суу / Вода:</p>
                   <p className="text-sm italic">{data.nutrition?.waterIntake || '—'}</p>
                </div>
                <div className="space-y-2">
                   <p className="text-[9px] uppercase font-bold opacity-40">Диета / Зыяндуу адаттар:</p>
                   <p className="text-sm italic">{data.nutrition?.dietType} / {data.nutrition?.harmfulHabits}</p>
                </div>
             </div>
          </div>

          {/* Footer - Signatures */}
          <div className="mt-20 flex justify-between pt-10 border-t border-gray-200">
             <div className="text-center w-60">
                <div className="h-10 border-b border-black mb-2" />
                <p className="text-[10px] uppercase font-black">Тренердин колу / Подпись тренера</p>
             </div>
             <div className="text-center w-60">
                <div className="h-10 border-b border-black mb-2" />
                <p className="text-[10px] uppercase font-black">Клиенттин колу / Подпись клиента</p>
             </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="absolute bottom-6 left-0 w-full text-center text-[8px] uppercase tracking-[0.5em] opacity-20 pointer-events-none">
           Generated by DOSTUC Fitness Management System
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Inter:wght@400;700;900&display=swap');
        
        .a4-sheet {
          width: 210mm;
          min-height: 297mm;
        }

        .notebook-lines {
          background-image: repeating-linear-gradient(transparent, transparent 27px, #e5e7eb 27px, #e5e7eb 28px);
          background-size: 100% 28px;
          margin-top: 50px;
        }

        .font-handwriting {
          font-family: 'Caveat', cursive;
        }

        .section-title {
          font-family: 'Inter', sans-serif;
          font-weight: 900;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          border-left: 4px solid #000;
          padding-left: 10px;
          line-height: 1;
        }

        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            background: white !important;
          }
          .a4-sheet {
            width: 100%;
            height: 100%;
            box-shadow: none;
            margin: 0;
          }
          .print\\:hidden {
            display: none !important;
          }
        }

        @media (max-width: 210mm) {
          .a4-sheet {
            width: 100%;
            height: auto;
            min-height: auto;
          }
        }
      `}</style>
    </div>
  );
}
