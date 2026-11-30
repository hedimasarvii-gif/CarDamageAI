import React from 'react';
import { 
  X, 
  Camera, 
  Sun, 
  Maximize, 
  CheckCircle2, 
  XCircle, 
  Focus, 
  ShieldCheck
} from 'lucide-react';

interface PhotoGuideModalProps {
  onClose: () => void;
}

export const PhotoGuideModal: React.FC<PhotoGuideModalProps> = ({ onClose }) => {
  const tips = [
    {
      title: 'زاویه ۴۵ درجه (نمای سه‌رخ)',
      desc: 'عکسبرداری با زاویه ۴۵ درجه از گوشه خودرو، امکان تفکیک همزمان سپر، کاپوت، گلگیر و چراغ را به هوش مصنوعی می‌دهد.',
      icon: Focus,
      doText: 'گرفتن کل قطعه آسیب‌دیده به همراه قطعات سالم همجوار',
      dontText: 'عکاسی از فاصله بسیار نزدیک بدون مشخص بودن هویت قطعه',
    },
    {
      title: 'نور طبیعی و یکنواخت',
      desc: 'عکاسی در نور روز و فضای باز بیشترین دقت در تشخیص عمق فرورفتگی‌ها و شکستگی‌های طلق چراغ را فراهم می‌کند.',
      icon: Sun,
      doText: 'عکاسی در سایه روشن طبیعی روز بدون انعکاس شدید',
      dontText: 'استفاده از فلاش مستقیم که باعث کوری حسگر در رنگ‌های متالیک می‌شود',
    },
    {
      title: 'فاصله استاندارد ۲ الی ۳ متری',
      desc: 'رعایت فاصله استاندارد باعث تصحیح اعوجاج لنز دوربین شده و دقت تشخیص ابعاد میلی‌متری را بالا می‌برد.',
      icon: Maximize,
      doText: 'نگهداشتن دوربین به صورت افقی و تراز با بدنه',
      dontText: 'عکاسی با زاویه کج یا از ارتفاع بسیار بالا',
    },
    {
      title: 'وضوح و ثبت پلاک خودرو',
      desc: 'برای رسمیت کارشناسی و تاییدیه بیمه، لازم است پلاک ملی یا نمای کلی جلو/عقب خودرو در تصویر مشخص باشد.',
      icon: ShieldCheck,
      doText: 'تصویر تمیز از بدنه خودرو (بدون لایه‌های گل و لای ضخیم)',
      dontText: 'ارسال تصویر تار یا مات ناشی از لرزش دست',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">
              راهنمای استاندارد عکاسی از خودرو برای حداکثر دقت هوش مصنوعی
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tips List */}
        <div className="mt-5 space-y-4 text-xs">
          {tips.map((tip, idx) => {
            const Icon = tip.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-right"
              >
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
                  <Icon className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>{tip.title}</span>
                </div>

                <p className="text-slate-300 leading-relaxed text-xs">
                  {tip.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800/60 text-[11px]">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>روش صحیح: {tip.doText}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-rose-400">
                    <XCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>نادرست: {tip.dontText}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            توصیه شده توسط کمیته فنی ارزیابان خسارت بیمه
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs cursor-pointer transition-colors"
          >
            متوجه شدم، بارگذاری عکس
          </button>
        </div>

      </div>
    </div>
  );
};
