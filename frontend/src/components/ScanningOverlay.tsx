import React, { useEffect, useState } from 'react';
import { Cpu, CheckCircle2, Shield, Eye, Database, FileCheck } from 'lucide-react';
import { toPersianDigits } from '../utils/persianNumbers';

interface ScanningOverlayProps {
  imageUrl: string;
  onScanComplete: () => void;
}

export const ScanningOverlay: React.FC<ScanningOverlayProps> = ({
  imageUrl,
  onScanComplete,
}) => {
  const [progress, setProgress] = useState(12);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    { title: 'بارگذاری و بهینه‌سازی وضوح تصویر خودرو', icon: Eye },
    { title: 'سگمنت‌بندی فضایی قطعات بدنه (سپر، کاپوت، گلگیر، شاسی)', icon: Cpu },
    { title: 'تشخیص نوع و شدت آسیب (شکستگی، فرورفتگی، خراش)', icon: Shield },
    { title: 'استعلام بلادرنگ قیمت قطعات و نرخ مصوب اتحادیه', icon: Database },
    { title: 'محاسبه افت قیمت و تدوین کارنامه کارشناسی رسمی', icon: FileCheck },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onScanComplete();
          }, 400);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 6;
        const next = Math.min(prev + increment, 100);

        if (next > 80) setCurrentStepIndex(4);
        else if (next > 60) setCurrentStepIndex(3);
        else if (next > 40) setCurrentStepIndex(2);
        else if (next > 20) setCurrentStepIndex(1);

        return next;
      });
    }, 180);

    return () => clearInterval(timer);
  }, [onScanComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-500/20 relative overflow-hidden">
        
        {/* Glow corners */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 blur-2xl pointer-events-none"></div>

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
            <span className="text-sm font-bold text-white">
              در حال پردازش هوش مصنوعی DeepVision-AutoIR
            </span>
          </div>

          <div className="font-mono text-cyan-400 text-lg font-black">
            {toPersianDigits(progress)}%
          </div>
        </div>

        {/* Scanning Image Preview with Laser Line */}
        <div className="relative mt-5 rounded-2xl overflow-hidden border border-cyan-500/30 max-h-64 flex items-center justify-center bg-slate-950">
          <img
            src={imageUrl}
            alt="اسکن خودرو"
            className="w-full h-64 object-cover opacity-85 filter contrast-125"
          />

          {/* Laser scanning bar */}
          <div className="absolute left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_#22d3ee] animate-scanline pointer-events-none"></div>

          {/* Cyber Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d415_1px,transparent_1px),linear-gradient(to_bottom,#06b6d415_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none"></div>

          {/* AI Detection Targets animation */}
          <div className="absolute top-1/4 right-1/4 w-20 h-16 border-2 border-cyan-400/80 rounded bg-cyan-500/10 animate-pulse flex items-start justify-end p-1">
            <span className="text-[9px] font-mono bg-cyan-950/80 text-cyan-300 px-1 rounded">
              سپر ۹۸٪
            </span>
          </div>
          <div className="absolute bottom-1/3 left-1/3 w-24 h-16 border-2 border-amber-400/80 rounded bg-amber-500/10 animate-pulse flex items-start justify-end p-1">
            <span className="text-[9px] font-mono bg-amber-950/80 text-amber-300 px-1 rounded">
              کاپوت ۹۵٪
            </span>
          </div>

          {/* Corner crosshairs */}
          <div className="absolute top-2 left-2 text-cyan-400 font-mono text-[10px]">
            [CAM-CV: ACTIVE]
          </div>
          <div className="absolute top-2 right-2 text-cyan-400 font-mono text-[10px]">
            [FPS: 60]
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-5 space-y-2">
          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 transition-all duration-200"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Steps Checklist */}
        <div className="mt-5 space-y-2.5 text-right">
          {steps.map((st, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const Icon = st.icon;

            return (
              <div
                key={idx}
                className={`flex items-center gap-3 text-xs p-2 rounded-xl transition-colors ${
                  isCurrent
                    ? 'bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/30'
                    : isCompleted
                    ? 'text-slate-300'
                    : 'text-slate-600'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                ) : isCurrent ? (
                  <Icon className="w-4 h-4 text-cyan-400 flex-shrink-0 animate-spin" />
                ) : (
                  <div className="w-4 h-4 rounded-full border border-slate-700 flex-shrink-0"></div>
                )}
                <span className="flex-1">{st.title}</span>
                {isCurrent && (
                  <span className="text-[10px] text-cyan-400 font-mono">در حال تحلیل...</span>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
