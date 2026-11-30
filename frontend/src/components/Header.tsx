import React, { useState } from 'react';
import { 
  Car, 
  Camera, 
  HelpCircle, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Cpu
} from 'lucide-react';

interface HeaderProps {
  onNewScanClick: () => void;
  onOpenGuide: () => void;
  onSelectSample: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNewScanClick,
  onOpenGuide,
  onSelectSample,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/85 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand (RTL: right side) */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center group">
                <Car className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></span>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full"></span>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight bg-gradient-to-l from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">
                  CarDamage <span className="text-cyan-400 font-mono">AI</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  فارسی
                </span>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                سامانه هوشمند تشخیص و برآورد خسارت خودرو
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800">
            <a
              href="#upload-section"
              className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 hover:bg-slate-800/60 rounded-full transition-colors flex items-center gap-1.5"
            >
              <Camera className="w-4 h-4 text-cyan-400" />
              <span>بارگذاری و اسکن</span>
            </a>
            <button
              onClick={onSelectSample}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>نمونه‌های آماده</span>
            </button>
            <a
              href="#results-section"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 rounded-full transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>کارنامه و قطعات</span>
            </a>
            <a
              href="#faq-section"
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60 rounded-full transition-colors"
            >
              <span>سوالات متداول</span>
            </a>
          </nav>

          {/* Left Side Actions & Status */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Live Model Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[11px] font-mono">هوش مصنوعی نسخه ۴.۲ فعال</span>
            </div>

            {/* Guide Button */}
            <button
              onClick={onOpenGuide}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-colors cursor-pointer"
              title="راهنمای عکاسی استاندارد برای بیمه"
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* Primary Action Button */}
            <button
              onClick={onNewScanClick}
              className="relative group overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-slate-950" />
              <span>تحلیل خسارت خودرو</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onNewScanClick}
              className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold flex items-center gap-1"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>اسکن</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-cyan-500/20 px-4 py-5 space-y-3 backdrop-blur-2xl">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>مدل بینایی هوش مصنوعی نسخه ۴.۲ آنلاین است</span>
          </div>

          <a
            href="#upload-section"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-900 font-medium text-sm"
          >
            <Camera className="w-5 h-5 text-cyan-400" />
            <span>تصویر خودروی خود را بارگذاری کنید</span>
          </a>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onSelectSample();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-900 font-medium text-sm text-right cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>نمونه‌های آماده تست هوش مصنوعی</span>
          </button>

          <a
            href="#results-section"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-900 font-medium text-sm"
          >
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>مشاهده گزارش و کارنامه آسیب‌ها</span>
          </a>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenGuide();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-900 font-medium text-sm text-right cursor-pointer"
          >
            <HelpCircle className="w-5 h-5 text-blue-400" />
            <span>راهنمای عکاسی استاندارد بیمه</span>
          </button>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNewScanClick();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-center flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <Camera className="w-5 h-5 text-slate-950" />
              <span>تحلیل خسارت خودرو</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
