import React from 'react';
import { 
  Sparkles, 
  UploadCloud, 
  Eye, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  FileText, 
  Layers
} from 'lucide-react';
import { toPersianDigits } from '../utils/persianNumbers';

interface HeroSectionProps {
  onUploadClick: () => void;
  onExplorePresets: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onUploadClick,
  onExplorePresets,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Glows & Grid */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.18),rgba(255,255,255,0))]"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-cyan-500/10 via-blue-600/10 to-indigo-500/5 blur-3xl pointer-events-none -z-10"></div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium shadow-inner shadow-cyan-500/10 backdrop-blur-md animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>نسل نوین ارزیابی هوشمند خسارت خودرو با بینایی ماشین</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight sm:leading-none">
              <span className="block text-slate-100 mb-2">سامانه تخصصی و دقیق</span>
              <span className="bg-gradient-to-l from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">
                تشخیص هوشمند خسارت خودرو
              </span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl font-light">
              با بارگذاری تنها یک عکس، الگوریتم‌های هوش مصنوعی ما شدت صدمات بدنه، قطعات آسیب‌دیده، هزینه تقریبی تعمیرات طبق نرخ‌نامه اتحادیه و میزان افت قیمت بازار را ظرف چند ثانیه محاسبه می‌کنند.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
            <button
              onClick={onUploadClick}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 cursor-pointer"
            >
              <UploadCloud className="w-5 h-5 text-slate-950" />
              <span>تصویر خودروی خود را بارگذاری کنید</span>
            </button>

            <button
              onClick={onExplorePresets}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-cyan-500/40 font-bold text-base transition-all duration-300 flex items-center justify-center gap-2.5 backdrop-blur-md cursor-pointer"
            >
              <Eye className="w-5 h-5 text-cyan-400" />
              <span>مشاهده نمونه‌های تست‌شده</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-y-3 gap-x-6 text-xs sm:text-sm text-slate-400 pt-3 border-t border-slate-800/80 w-full">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>دقت تشخیصی {toPersianDigits('98.4')}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>تحلیل بلادرنگ در کمتر از ۳ ثانیه</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>مورد تایید کارشناسان بیمه و دادگستری</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-purple-400" />
              <span>صدور گزارش رسمی PDF با مهر دیجیتال</span>
            </div>
          </div>

          {/* 4 Feature Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full pt-8">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm text-right hover:border-cyan-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono">
                {toPersianDigits('+450,000')}
              </div>
              <div className="text-xs text-slate-400 mt-1">خودروی تحلیل‌شده در سامانه</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm text-right hover:border-emerald-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3">
                <Zap className="w-5 h-5" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono">
                {toPersianDigits('2.8')} ثانیه
              </div>
              <div className="text-xs text-slate-400 mt-1">میانگین سرعت پردازش عکس</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm text-right hover:border-blue-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-3">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono">
                {toPersianDigits('98.4')}%
              </div>
              <div className="text-xs text-slate-400 mt-1">میزان اطمینان هوش مصنوعی</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm text-right hover:border-amber-500/30 transition-all">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3">
                <FileText className="w-5 h-5" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white font-mono">
                ۱۰۰٪ رسمی
              </div>
              <div className="text-xs text-slate-400 mt-1">محاسبه بر پایه نرخ‌نامه اتحادیه</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
