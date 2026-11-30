import React, { useState } from 'react';
import { 
  Wrench, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  Filter, 
  Tag
} from 'lucide-react';
import { DamagedPart } from '../types/damage';
import { formatToman, formatPercent, toPersianDigits } from '../utils/persianNumbers';

interface DamagedPartsTableProps {
  parts: DamagedPart[];
  selectedBoxId?: string | null;
  onSelectBox: (boxId: string | null) => void;
}

export const DamagedPartsTable: React.FC<DamagedPartsTableProps> = ({
  parts,
  selectedBoxId,
  onSelectBox,
}) => {
  const [filterAction, setFilterAction] = useState<string>('همه');

  const filteredParts = parts.filter((part) => {
    if (filterAction === 'همه') return true;
    if (filterAction === 'تعویض') return part.action.includes('تعویض');
    if (filterAction === 'PDR') return part.action.includes('PDR');
    if (filterAction === 'نقاشی') return part.action.includes('رنگ‌آمیزی');
    return true;
  });

  return (
    <div className="space-y-4">
      
      {/* Header & Filter Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xl font-black text-white">
              قطعات آسیب‌دیده و ارزیابی تعمیرات
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold">
              {toPersianDigits(parts.length)} قطعه
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            تفکیک کارشناسی قطعات نیازمند تعویض، صافکاری بدون رنگ PDR و بازسازی طبق استانداردهای خودروساز
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-2xl border border-slate-800 self-start sm:self-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400 mr-2" />
          {[
            { label: 'همه قطعات', value: 'همه' },
            { label: 'تعویضی', value: 'تعویض' },
            { label: 'صافکاری PDR', value: 'PDR' },
            { label: 'رنگ‌آمیزی', value: 'نقاشی' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilterAction(f.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filterAction === f.value
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Parts Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredParts.map((part) => {
          const isSelected = part.boxId && selectedBoxId === part.boxId;

          return (
            <div
              key={part.id}
              onClick={() => part.boxId && onSelectBox(isSelected ? null : part.boxId)}
              className={`p-5 rounded-3xl border transition-all duration-200 relative overflow-hidden flex flex-col justify-between ${
                part.boxId ? 'cursor-pointer' : ''
              } ${
                isSelected
                  ? 'bg-cyan-950/40 border-cyan-400 shadow-xl shadow-cyan-500/10 ring-2 ring-cyan-500/30'
                  : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/90'
              }`}
            >
              {/* Part Title and Category */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 tracking-wider uppercase mb-0.5 block">
                      دسته‌بندی: {part.category}
                    </span>
                    <h4 className="text-base font-bold text-white group-hover:text-cyan-300">
                      {part.name}
                    </h4>
                  </div>

                  {/* Severity badge */}
                  <span
                    className={`text-[11px] px-2.5 py-0.5 rounded-lg font-bold border flex items-center gap-1 flex-shrink-0 ${
                      part.severity === 'بحرانی'
                        ? 'bg-red-500/20 text-red-300 border-red-500/30'
                        : part.severity === 'شدید'
                        ? 'bg-orange-500/20 text-orange-300 border-orange-500/30'
                        : part.severity === 'متوسط'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    }`}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span>{part.severity}</span>
                  </span>
                </div>

                {/* Detected Damage Type badge */}
                <div className="my-2 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Tag className="w-3 h-3 text-cyan-400" />
                    <span className="font-semibold text-slate-300">نوع خسارت شناسایی‌شده:</span>
                  </div>
                  <p className="text-xs text-slate-200 font-medium">
                    {part.damageType}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 leading-relaxed mb-3">
                  {part.description}
                </p>
              </div>

              {/* Bottom Meta & Costs */}
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                
                {/* Action & Confidence */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-400">دستور کار:</span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-500/10 text-cyan-300 font-bold border border-blue-500/20">
                      {part.action}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-400 font-mono">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    <span>اطمینان هوش مصنوعی:</span>
                    <span className="text-emerald-400 font-bold">
                      {formatPercent(part.confidence)}
                    </span>
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[11px] text-slate-400 block">هزینه قطعه یدکی:</span>
                    <span className="font-bold text-slate-200">
                      {part.estimatedPartCost === 0 ? 'بدون تعویض (۰ تومان)' : formatToman(part.estimatedPartCost)}
                    </span>
                  </div>

                  <div className="text-left space-y-0.5">
                    <span className="text-[11px] text-slate-400 block">اجرت صافکاری / نقاشی:</span>
                    <span className="font-bold text-cyan-400">
                      {formatToman(part.estimatedLaborCost)}
                    </span>
                  </div>
                </div>

                {/* Structural Risk & Repair Time */}
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-500" />
                    <span>مدت ترمیم: {toPersianDigits(part.repairDays)} روز کاری</span>
                  </div>

                  {part.structuralRisk ? (
                    <span className="text-amber-400 flex items-center gap-1 font-medium">
                      <ShieldAlert className="w-3 h-3" />
                      <span>هشدار اتصال به شاسی</span>
                    </span>
                  ) : (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>سطحی (بدون درگیری شاسی)</span>
                    </span>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
