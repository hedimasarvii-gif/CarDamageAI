import React from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  Car, 
  Compass
} from 'lucide-react';
import { AnalysisResult } from '../types/damage';

interface StructuralRiskSectionProps {
  result: AnalysisResult;
}

export const StructuralRiskSection: React.FC<StructuralRiskSectionProps> = ({ result }) => {
  const { structuralIntegrity } = result;

  const zones = [
    {
      name: 'سر شاسی و پالونی جلو',
      safe: structuralIntegrity.frontChassisSafe,
      note: structuralIntegrity.frontChassisSafe 
        ? 'بدون انحراف هندسی و کشیدگی فلز، تراز طولی استاندارد' 
        : 'هشدار: احتمال دفرمگی سرشاسی و نیازمند مترکشی دقیق',
    },
    {
      name: 'ستون‌های میانی و کلاف سقف (A & B Pillars)',
      safe: structuralIntegrity.pillarsSafe,
      note: structuralIntegrity.pillarsSafe 
        ? 'اتاق یکپارچه و زاویه درها دارای درزبندی فابریک است' 
        : 'نیاز به کنترل تقارن و رگلاژ استراکچر ستون',
    },
    {
      name: 'کف صندوق و شاسی عقب',
      safe: structuralIntegrity.rearChassisSafe,
      note: structuralIntegrity.rearChassisSafe 
        ? 'کف جا زاپاسی سالم، سینی عقب بدون امواج ضربه‌ای' 
        : 'هشدار: برخورد به دیاق و کفی صندوق عقب',
    },
    {
      name: 'ایربگ‌ها و پیش‌کشنده کمربند',
      safe: !structuralIntegrity.airbagDeployedRisk,
      note: !structuralIntegrity.airbagDeployedRisk 
        ? 'سنسورهای شتاب منفی عدم فعال‌سازی کیسه هوا را تایید می‌کنند' 
        : 'هشدار: کد فعال‌سازی ایربگ راننده یا سرنشین در ECU ثبت شده است',
    },
  ];

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 backdrop-blur-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold mb-1">
            <Compass className="w-4 h-4" />
            <span>پایش پایداری ایمنی خودرو</span>
          </div>
          <h3 className="text-xl font-black text-white">
            تحلیل خسارت پنهان و یکپارچگی شاسی (Structural Integrity)
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            بررسی هوش مصنوعی روی انتقال تنش‌های تصادف به اسکلت اصلی خودرو، زاویه چرخ‌ها و ایمنی سرنشینان
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
          <Car className="w-4 h-4 text-cyan-400" />
          <span className="text-slate-300">تیپ بدنه: {result.vehicle.bodyType}</span>
        </div>
      </div>

      {/* Grid of 4 Zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {zones.map((zone, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border transition-all ${
              zone.safe
                ? 'bg-slate-950/60 border-slate-800/80 hover:border-emerald-500/30'
                : 'bg-red-950/20 border-red-500/40 hover:border-red-500/60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-white flex items-center gap-2">
                {zone.safe ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                )}
                <span>{zone.name}</span>
              </span>

              <span
                className={`text-[10px] px-2 py-0.5 rounded-md font-bold ${
                  zone.safe
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-red-500/20 text-red-300 animate-pulse'
                }`}
              >
                {zone.safe ? 'سالم و استاندارد' : 'هشدار نیازمند بررسی'}
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {zone.note}
            </p>
          </div>
        ))}
      </div>

      {/* Expert Note Banner */}
      <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs">
          <span className="font-bold text-cyan-200 block">جمع‌بندی کارشناسی سازه:</span>
          <p className="text-slate-300 leading-relaxed">
            {structuralIntegrity.notes}
          </p>
        </div>
      </div>

    </div>
  );
};
