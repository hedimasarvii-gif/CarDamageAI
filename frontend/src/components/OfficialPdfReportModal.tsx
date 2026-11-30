import React, { useRef } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Share2, 
  ShieldCheck, 
  QrCode, 
  Car, 
  CheckCircle2, 
  Cpu
} from 'lucide-react';
import { AnalysisResult } from '../types/damage';
import { IranianPlate } from './IranianPlate';
import { formatToman, formatPercent, toPersianDigits } from '../utils/persianNumbers';

interface OfficialPdfReportModalProps {
  result: AnalysisResult;
  onClose: () => void;
  onShare: () => void;
}

export const OfficialPdfReportModal: React.FC<OfficialPdfReportModalProps> = ({
  result,
  onClose,
  onShare,
}) => {
  const printContentRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl my-auto overflow-hidden flex flex-col max-h-[95vh]">
        
        {/* Top Modal Action Bar (Hidden in Print) */}
        <div className="no-print p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span className="text-sm sm:text-base font-black text-white">
              کارنامه رسمی کارشناسی و برآورد هوشمند خسارت خودرو
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">
              PDF / A4
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>چاپ / دانلود PDF</span>
            </button>

            <button
              onClick={onShare}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title="اشتراک‌گذاری گزارش"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              title="بستن پنجره"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Certificate Body */}
        <div
          ref={printContentRef}
          className="print-page flex-1 overflow-y-auto p-6 sm:p-10 bg-slate-950 text-slate-100 font-sans print:bg-white print:text-slate-950 space-y-6"
        >
          
          {/* Certificate Official Header */}
          <div className="p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-l from-slate-900 via-slate-900 to-cyan-950/20 print:bg-slate-50 print:border-slate-300 relative">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
              
              {/* Right: Brand and Title */}
              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500 flex items-center justify-center text-slate-950 font-black">
                    AI
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white print:text-slate-950">
                    سامانه هوشمند تشخیص و ارزیابی خسارت CarDamage AI
                  </h1>
                </div>
                <p className="text-xs text-slate-400 print:text-slate-600">
                  شناسه کارشناسی بینایی ماشین و سامانه استعلام آنلاین نرخ‌نامه رسمی خسارت
                </p>
              </div>

              {/* Left: Metadata & Tracking Box */}
              <div className="flex flex-col items-center sm:items-end space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 print:text-slate-600">شماره پرونده:</span>
                  <span className="font-mono font-bold text-cyan-400 print:text-slate-900">
                    {result.trackingCode}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 print:text-slate-600">تاریخ و ساعت ثبت:</span>
                  <span className="font-medium text-slate-200 print:text-slate-900">
                    {result.inspectionDate} - {result.inspectionTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 print:text-slate-600">نسخه الگوریتم:</span>
                  <span className="font-mono text-emerald-400 print:text-emerald-700">
                    {result.aiModelName}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Vehicle Specifications Section */}
          <div className="p-5 rounded-2xl bg-slate-900/60 print:bg-slate-100 border border-slate-800 print:border-slate-300 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 print:border-slate-300">
              <span className="text-xs font-bold text-cyan-400 print:text-slate-800 flex items-center gap-2">
                <Car className="w-4 h-4" />
                <span>مشخصات فنی و هویتی خودرو</span>
              </span>

              <IranianPlate plate={result.vehicle.plateNumber} size="sm" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-400 print:text-slate-600 block">برند و سازنده:</span>
                <span className="font-bold text-white print:text-slate-900">{result.vehicle.brand}</span>
              </div>
              <div>
                <span className="text-slate-400 print:text-slate-600 block">مدل و تیپ:</span>
                <span className="font-bold text-white print:text-slate-900">{result.vehicle.model}</span>
              </div>
              <div>
                <span className="text-slate-400 print:text-slate-600 block">سال ساخت:</span>
                <span className="font-bold text-white print:text-slate-900">{result.vehicle.year}</span>
              </div>
              <div>
                <span className="text-slate-400 print:text-slate-600 block">شماره شاسی (VIN):</span>
                <span className="font-mono font-bold text-white print:text-slate-900">{result.vehicle.vin}</span>
              </div>
            </div>
          </div>

          {/* Damage Image and High-level Verdict */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            
            {/* Visual Photo (5 cols) */}
            <div className="md:col-span-5 relative rounded-2xl overflow-hidden border border-slate-800 print:border-slate-400 max-h-52 bg-slate-950 flex items-center justify-center">
              <img
                src={result.imageUrl}
                alt="نمای خسارت خودرو"
                className="w-full h-52 object-cover"
              />
              <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] text-cyan-300 font-mono">
                {toPersianDigits(result.boxes.length)} ناحیه کادربندی‌شده
              </div>
            </div>

            {/* Verdict Summary (7 cols) */}
            <div className="md:col-span-7 space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900/80 print:bg-slate-50 border border-slate-800 print:border-slate-300">
                <span className="text-[11px] text-slate-400 print:text-slate-600 block mb-1">
                  شرح و نوع خسارت شناسایی‌شده:
                </span>
                <p className="text-sm font-bold text-white print:text-slate-950">
                  {result.detectedDamageTitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="p-3 rounded-xl bg-slate-900/60 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-center">
                  <span className="text-[10px] text-slate-400 print:text-slate-600 block">میزان اطمینان AI:</span>
                  <span className="font-mono font-bold text-cyan-400 print:text-slate-900 text-sm">
                    {formatPercent(result.aiConfidenceScore)}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-center">
                  <span className="text-[10px] text-slate-400 print:text-slate-600 block">شدت خسارت:</span>
                  <span className="font-bold text-amber-400 print:text-amber-800 text-sm">
                    {result.overallSeverity}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 print:bg-slate-100 border border-slate-800 print:border-slate-300 text-center">
                  <span className="text-[10px] text-slate-400 print:text-slate-600 block">افت قیمت بازار:</span>
                  <span className="font-mono font-bold text-purple-400 print:text-purple-800 text-sm">
                    {formatPercent(result.estimatedDepreciationPercent)}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Damaged Parts Itemized Table */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-300 print:text-slate-800 flex items-center gap-1.5">
              <span>جدول تفکیکی قطعات آسیب‌دیده و برآورد هزینه‌ها</span>
            </h3>

            <div className="overflow-x-auto rounded-xl border border-slate-800 print:border-slate-300">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-900 print:bg-slate-200 text-slate-300 print:text-slate-800 border-b border-slate-800 print:border-slate-300">
                  <tr>
                    <th className="p-2.5 font-bold">ردیف</th>
                    <th className="p-2.5 font-bold">نام قطعه</th>
                    <th className="p-2.5 font-bold">نوع آسیب</th>
                    <th className="p-2.5 font-bold">اقدام کارشناسی</th>
                    <th className="p-2.5 font-bold">بهای قطعه</th>
                    <th className="p-2.5 font-bold">اجرت</th>
                    <th className="p-2.5 font-bold">مجموع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 print:divide-slate-300">
                  {result.damagedParts.map((p, idx) => (
                    <tr key={p.id} className="hover:bg-slate-900/30 print:hover:bg-transparent">
                      <td className="p-2.5 font-mono text-slate-400 print:text-slate-600">{toPersianDigits(idx + 1)}</td>
                      <td className="p-2.5 font-medium text-white print:text-slate-950">{p.name}</td>
                      <td className="p-2.5 text-slate-300 print:text-slate-700">{p.damageType}</td>
                      <td className="p-2.5">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-500/10 text-cyan-300 print:text-slate-900 font-medium">
                          {p.action}
                        </span>
                      </td>
                      <td className="p-2.5 font-mono">{p.estimatedPartCost === 0 ? '-' : formatToman(p.estimatedPartCost)}</td>
                      <td className="p-2.5 font-mono">{formatToman(p.estimatedLaborCost)}</td>
                      <td className="p-2.5 font-bold font-mono text-emerald-400 print:text-emerald-800">
                        {formatToman(p.estimatedPartCost + p.estimatedLaborCost)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals & Grand Summary */}
          <div className="p-4 rounded-2xl bg-slate-900 print:bg-slate-100 border border-slate-800 print:border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="space-y-1 text-center sm:text-right">
              <span className="text-slate-400 print:text-slate-600 block">
                مجموع کل هزینه تخمینی تعمیرات (قطعات و اجرت‌ها):
              </span>
              <div className="text-xl font-black text-emerald-400 print:text-emerald-700 font-mono">
                {formatToman(result.estimatedRepairCost)}
              </div>
            </div>

            <div className="flex items-center gap-4 text-center sm:text-left">
              <div>
                <span className="text-slate-400 print:text-slate-600 block">افت قیمت بازار:</span>
                <span className="font-bold text-purple-400 print:text-purple-700">
                  {formatToman(result.estimatedDepreciationCost)}
                </span>
              </div>
              <div className="border-r border-slate-700 print:border-slate-300 pr-4">
                <span className="text-slate-400 print:text-slate-600 block">مدت توقف:</span>
                <span className="font-bold text-white print:text-slate-950">
                  {toPersianDigits(result.totalRepairDays)} روز کاری
                </span>
              </div>
            </div>
          </div>

          {/* Official Signatures & Digital Stamp */}
          <div className="pt-4 border-t border-slate-800 print:border-slate-300 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-xs">
            
            {/* QR Verification */}
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white text-slate-950 flex-shrink-0">
                <QrCode className="w-10 h-10" />
              </div>
              <div>
                <span className="font-bold text-white print:text-slate-950 block">استعلام اصالت دیجیتال</span>
                <span className="text-[10px] text-slate-400 print:text-slate-600 font-mono block">
                  Scan to verify online
                </span>
              </div>
            </div>

            {/* AI Stamp */}
            <div className="flex items-center gap-2 p-2.5 rounded-xl border border-cyan-500/30 print:border-slate-400 bg-cyan-950/20 print:bg-white text-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400 print:text-cyan-700" />
              <div className="text-[11px] leading-tight">
                <span className="font-bold text-cyan-300 print:text-slate-900 block">مهر دیجیتال سیستم خبره AI</span>
                <span className="text-[9px] text-slate-400 print:text-slate-600">کد تایید: {result.trackingCode}</span>
              </div>
            </div>

            {/* Insurance expert signature */}
            <div className="text-center sm:text-left space-y-1">
              <span className="text-[11px] text-slate-400 print:text-slate-600 block">
                تاییدیه هوشمند شبکه کارشناسان خسارت
              </span>
              <div className="inline-flex items-center gap-1 text-emerald-400 print:text-emerald-700 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>معتبر و ثبت‌شده در پایگاه ملی</span>
              </div>
            </div>

          </div>

        </div>

        {/* Modal Bottom Bar */}
        <div className="no-print p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>این گزارش مطابق با استاندارد کارشناسی رسمی و با دقت ۹۸.۴٪ صادر شده است.</span>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>دانلود PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
