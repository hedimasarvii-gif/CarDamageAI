import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Car, 
  Building2, 
  AlertCircle
} from 'lucide-react';
import { AnalysisResult } from '../types/damage';
import { IranianPlate } from './IranianPlate';
import { formatToman, toPersianDigits } from '../utils/persianNumbers';

interface InsuranceClaimModalProps {
  result: AnalysisResult;
  onClose: () => void;
  onSubmitSuccess: (trackingNumber: string) => void;
}

export const InsuranceClaimModal: React.FC<InsuranceClaimModalProps> = ({
  result,
  onClose,
  onSubmitSuccess,
}) => {
  const [insuranceCompany, setInsuranceCompany] = useState('بیمه ایران');
  const [policyType, setPolicyType] = useState<'ثالث' | 'بدنه'>('بدنه');
  const [policyNumber, setPolicyNumber] = useState('۱۴۰۳/۸۸/۳۹۱۸۲');
  const [insuredName, setInsuredName] = useState('علیرضا رضایی');
  const [nationalId, setNationalId] = useState('۰۰۱۸۲۹۳۸۱۱');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      const tracking = `INS-IR-${Math.floor(100000 + Math.random() * 900000)}`;
      onSubmitSuccess(tracking);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">
              تشکیل الکترونیکی پرونده خسارت بیمه
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
          
          {/* Quick info chip */}
          <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white">
                {result.vehicle.brand} {result.vehicle.model}
              </span>
            </div>
            <IranianPlate plate={result.vehicle.plateNumber} size="sm" />
          </div>

          {/* Insurance Company Selector */}
          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              شرکت بیمه‌گر طرف قرارداد:
            </label>
            <select
              value={insuranceCompany}
              onChange={(e) => setInsuranceCompany(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 text-xs"
            >
              <option value="بیمه ایران">بیمه ایران (سهامی عام)</option>
              <option value="بیمه آسیا">بیمه آسیا</option>
              <option value="بیمه دانا">بیمه دانا</option>
              <option value="بیمه البرز">بیمه البرز</option>
              <option value="بیمه کوثر">بیمه کوثر</option>
              <option value="بیمه معلم">بیمه معلم</option>
              <option value="بیمه پاسارگاد">بیمه پاسارگاد</option>
              <option value="بیمه سامان">بیمه سامان</option>
              <option value="بیمه پارسیان">بیمه پارسیان</option>
              <option value="بیمه کارآفرین">بیمه کارآفرین</option>
            </select>
          </div>

          {/* Policy Type & Policy Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">نوع پوشش بیمه‌ای:</label>
              <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
                <button
                  type="button"
                  onClick={() => setPolicyType('بدنه')}
                  className={`flex-1 py-1.5 rounded-lg text-center font-bold transition-all ${
                    policyType === 'بدنه' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  بیمه بدنه خودرو
                </button>
                <button
                  type="button"
                  onClick={() => setPolicyType('ثالث')}
                  className={`flex-1 py-1.5 rounded-lg text-center font-bold transition-all ${
                    policyType === 'ثالث' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'
                  }`}
                >
                  شخص ثالث (زیان‌دیده)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">شماره بیمه‌نامه:</label>
              <input
                type="text"
                value={policyNumber}
                onChange={(e) => setPolicyNumber(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono text-left"
                dir="ltr"
              />
            </div>
          </div>

          {/* Insured Person Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">نام و نام خانوادگی بیمه‌گذار:</label>
              <input
                type="text"
                value={insuredName}
                onChange={(e) => setInsuredName(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">کد ملی ۱۰ رقمی:</label>
              <input
                type="text"
                maxLength={10}
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                required
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono text-left"
                dir="ltr"
              />
            </div>
          </div>

          {/* Assessment Attachments Preview */}
          <div className="p-3.5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-300 block">پیوست‌های پرونده متصل به هوش مصنوعی:</span>
            <div className="space-y-1 text-slate-300">
              <div className="flex items-center justify-between">
                <span>• برآورد هزینه کارشناسی:</span>
                <span className="font-bold text-emerald-400 font-mono">
                  {formatToman(result.estimatedRepairCost)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>• تعداد قطعات مستندسازی‌شده:</span>
                <span className="text-white font-mono">{toPersianDigits(result.damagedParts.length)} قطعه</span>
              </div>
              <div className="flex items-center justify-between">
                <span>• ضمیمه کروکی و عکس‌های تصادف:</span>
                <span className="text-emerald-400 font-medium">آماده ارسال آنلاین</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-400 text-[11px]">
            <AlertCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>
              اطلاعات پس از ثبت به درگاه سانجاب سامانه نظارت و هماهنگی بیمه مرکزی ارسال می‌گردد.
            </span>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  <span>در حال اتصال به سامانه سنحاب...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>ارسال نهایی پرونده به {insuranceCompany}</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
