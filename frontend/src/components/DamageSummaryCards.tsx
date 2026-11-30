import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Coins, 
  TrendingDown, 
  Clock
} from 'lucide-react';
import { AnalysisResult } from '../types/damage';
import { formatToman, formatPercent, toPersianDigits } from '../utils/persianNumbers';

interface DamageSummaryCardsProps {
  result: AnalysisResult;
}

export const DamageSummaryCards: React.FC<DamageSummaryCardsProps> = ({ result }) => {
  // Severity styling and meter
  const getSeverityColor = (sev: string) => {
    switch (sev) {
      case 'خفیف':
        return {
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/30',
          text: 'text-emerald-400',
          pill: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
          meterWidth: '25%',
        };
      case 'متوسط':
        return {
          bg: 'bg-amber-500/10',
          border: 'border-amber-500/30',
          text: 'text-amber-400',
          pill: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
          meterWidth: '55%',
        };
      case 'شدید':
        return {
          bg: 'bg-orange-500/10',
          border: 'border-orange-500/30',
          text: 'text-orange-400',
          pill: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
          meterWidth: '80%',
        };
      case 'بحرانی':
      default:
        return {
          bg: 'bg-red-500/10',
          border: 'border-red-500/30',
          text: 'text-red-400',
          pill: 'bg-red-500/20 text-red-300 border-red-500/30',
          meterWidth: '100%',
        };
    }
  };

  const sevStyle = getSeverityColor(result.overallSeverity);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      
      {/* 1. میزان اطمینان هوش مصنوعی (AI Confidence Score) */}
      <div className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800/80 hover:border-cyan-500/40 backdrop-blur-xl transition-all relative overflow-hidden group">
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-500/20 transition-all pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400">
            میزان اطمینان هوش مصنوعی
          </span>
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-black text-white font-mono">
            {formatPercent(result.aiConfidenceScore)}
          </span>
          <span className="text-xs text-cyan-400 font-medium">تطابق شبکه عصبی</span>
        </div>

        {/* Confidence progress bar */}
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden p-0.5 border border-slate-700/60">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
            style={{ width: `${result.aiConfidenceScore}%` }}
          ></div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2.5">
          <span>اعتبارسنجی: YOLOv11</span>
          <span className="text-emerald-400">سطح دقت A+</span>
        </div>
      </div>

      {/* 2. شدت خسارت (Damage Severity) */}
      <div className={`p-5 rounded-3xl ${sevStyle.bg} border ${sevStyle.border} backdrop-blur-xl transition-all relative overflow-hidden`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-300">
            شدت خسارت
          </span>
          <div className={`w-8 h-8 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center ${sevStyle.text}`}>
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl font-black text-white">
            {result.overallSeverity}
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded-md font-bold border ${sevStyle.pill}`}>
            نمره: {toPersianDigits(result.severityScore)} از ۱۰
          </span>
        </div>

        {/* Severity gauge meter */}
        <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden p-0.5 border border-slate-700/60">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              result.overallSeverity === 'خفیف'
                ? 'bg-emerald-400'
                : result.overallSeverity === 'متوسط'
                ? 'bg-amber-400'
                : result.overallSeverity === 'شدید'
                ? 'bg-orange-500'
                : 'bg-red-500'
            }`}
            style={{ width: sevStyle.meterWidth }}
          ></div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2.5">
          <span>نیاز به تعمیرگاه تخصصی</span>
          <span className="font-mono text-slate-300">{toPersianDigits(result.totalRepairDays)} روز کاری</span>
        </div>
      </div>

      {/* 3. هزینه تخمینی تعمیر (Estimated Repair Cost) */}
      <div className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800/80 hover:border-emerald-500/40 backdrop-blur-xl transition-all relative overflow-hidden group">
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400">
            هزینه تخمینی تعمیر
          </span>
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Coins className="w-4 h-4" />
          </div>
        </div>

        <div className="space-y-0.5 mb-2">
          <div className="text-xl sm:text-2xl font-black text-emerald-400">
            {formatToman(result.estimatedRepairCost)}
          </div>
        </div>

        <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800">
          <span>بازه برآورد:</span>
          <span className="font-medium text-slate-300">
            {toPersianDigits(Math.floor(result.costRangeMin / 1000000))} تا {toPersianDigits(Math.floor(result.costRangeMax / 1000000))} م.ت
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
          <span>مرجع استعلام:</span>
          <span className="text-emerald-400 font-medium">نرخ‌نامه اتحادیه ۱۴۰۴</span>
        </div>
      </div>

      {/* 4. افت قیمت تخمینی خودرو (Estimated Vehicle Depreciation) */}
      <div className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800/80 hover:border-purple-500/40 backdrop-blur-xl transition-all relative overflow-hidden group">
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-purple-500/10 rounded-full blur-xl group-hover:bg-purple-500/20 transition-all pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400">
            افت قیمت تخمینی بازار
          </span>
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <TrendingDown className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-black text-purple-300 font-mono">
            {formatPercent(result.estimatedDepreciationPercent)}
          </span>
          <span className="text-xs text-slate-400">کسر از ارزش معاملاتی</span>
        </div>

        <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800">
          <span>مبلغ افت حدودی:</span>
          <span className="font-bold text-slate-200">
            {formatToman(result.estimatedDepreciationCost)}
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-500" />
            <span>مدت توقف در تعمیرگاه:</span>
          </span>
          <span className="text-purple-300 font-medium">{toPersianDigits(result.totalRepairDays)} روز</span>
        </div>
      </div>

    </div>
  );
};
