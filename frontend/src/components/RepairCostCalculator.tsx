import React, { useState } from 'react';
import { 
  Receipt, 
  Layers, 
  Paintbrush, 
  Wrench, 
  Check, 
  HelpCircle
} from 'lucide-react';
import { AnalysisResult } from '../types/damage';
import { formatToman, toPersianDigits } from '../utils/persianNumbers';

interface RepairCostCalculatorProps {
  result: AnalysisResult;
  onOpenPdf: () => void;
  onOpenInsurance: () => void;
}

export const RepairCostCalculator: React.FC<RepairCostCalculatorProps> = ({
  result,
  onOpenPdf,
  onOpenInsurance,
}) => {
  // Quality options
  const [partGrade, setPartGrade] = useState<'oem' | 'aftermarket' | 'stock'>('oem');

  const gradeMultiplier = partGrade === 'oem' ? 1.0 : partGrade === 'aftermarket' ? 0.78 : 0.65;

  const currentPartsCost = Math.round(result.costBreakdown.partsTotal * gradeMultiplier);
  const currentTotal = 
    currentPartsCost + 
    result.costBreakdown.pdrLabor + 
    result.costBreakdown.paintLabor + 
    result.costBreakdown.mechanicLabor;

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/70 border border-slate-800 backdrop-blur-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold mb-1">
            <Receipt className="w-4 h-4" />
            <span>پیش‌فاکتور رسمی و ریزهزینه‌ها</span>
          </div>
          <h3 className="text-xl font-black text-white">
            برآورد جامع مالی و هزینه قطعات و اجرت
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            محاسبه تفکیکی بر اساس نرخ مصوب اتحادیه صنف دارندگان تعمیرگاه و کارشناسان خسارت بیمه
          </p>
        </div>

        {/* Quality Level Switcher */}
        <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-start sm:self-auto">
          {[
            { id: 'oem', label: 'قطعه شرکتی (OEM)', desc: 'ایساکو / سایپایدک' },
            { id: 'aftermarket', label: 'وارداتی درجه یک', desc: 'تضمین کیفیت' },
            { id: 'stock', label: 'استوک اصلی تمیز', desc: 'مقرون‌به‌صرفه' },
          ].map((grade) => (
            <button
              key={grade.id}
              onClick={() => setPartGrade(grade.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                partGrade === grade.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {grade.label}
            </button>
          ))}
        </div>
      </div>

      {/* Itemized Rows */}
      <div className="space-y-3">
        
        {/* Row 1: قطعات یدکی */}
        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">مجموع بهای قطعات تعویضی</span>
              <span className="text-[11px] text-slate-400">
                {partGrade === 'oem'
                  ? 'قطعات فابریک کارخانه و بسته‌بندی پلمپ شرکتی'
                  : partGrade === 'aftermarket'
                  ? 'قطعات وارداتی استاندارد تحت لیسانس'
                  : 'قطعات اصلی فابریک بازشده از خودروهای کم‌کارکرد'}
              </span>
            </div>
          </div>
          <div className="text-left font-bold text-sm text-slate-100 font-mono">
            {formatToman(currentPartsCost)}
          </div>
        </div>

        {/* Row 2: اجرت صافکاری PDR */}
        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">اجرت صافکاری بدون رنگ PDR و شاسی‌کشی</span>
              <span className="text-[11px] text-slate-400">
                احیای خطوط اولیه بدنه بدون تغییر ضخامت رنگ و ممانعت از افت قیمت
              </span>
            </div>
          </div>
          <div className="text-left font-bold text-sm text-slate-100 font-mono">
            {formatToman(result.costBreakdown.pdrLabor)}
          </div>
        </div>

        {/* Row 3: نقاشی کوره‌ای */}
        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Paintbrush className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">اجرت رنگ‌آمیزی کوره‌ای و کیلر ضدخش</span>
              <span className="text-[11px] text-slate-400">
                ترکیب کامپیوتری رنگ، پخت در دمای ۶۵ درجه، لیسه‌گیری و پولیش نهایی
              </span>
            </div>
          </div>
          <div className="text-left font-bold text-sm text-slate-100 font-mono">
            {formatToman(result.costBreakdown.paintLabor)}
          </div>
        </div>

        {/* Row 4: مکانیکی و مونتاژ */}
        <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">اجرت بازوبست، تنظیمات جلوبندی و سیم‌کشی</span>
              <span className="text-[11px] text-slate-400">
                مونتاژ استاندارد، کالیبراسیون سنسورها و چراغ‌ها، دیاگ خطاهای ECU
              </span>
            </div>
          </div>
          <div className="text-left font-bold text-sm text-slate-100 font-mono">
            {formatToman(result.costBreakdown.mechanicLabor)}
          </div>
        </div>

      </div>

      {/* Total Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-900 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-slate-400 block">
            جمع کل هزینه تخمینی تعمیر (قطعات + اجرت‌ها):
          </span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1 font-mono">
            {formatToman(currentTotal)}
          </div>
          <span className="text-[11px] text-slate-500 block mt-0.5">
            بازه انحراف مجاز: {toPersianDigits(result.costRangeMin.toLocaleString())} تا {toPersianDigits(result.costRangeMax.toLocaleString())} تومان
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenPdf}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>دانلود گزارش PDF</span>
          </button>

          <button
            onClick={onOpenInsurance}
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>تشکیل پرونده خسارت بیمه</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <HelpCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
        <span>
          کلیه مبالغ فوق براساس میانگین تعرفه رسمی اتحادیه صنف تعمیرکاران خودرو، صافکاران و نقاشان سال ۱۴۰۴ محاسبه گردیده است.
        </span>
      </div>

    </div>
  );
};
