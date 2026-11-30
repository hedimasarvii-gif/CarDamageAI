import React, { useState } from 'react';
import { HelpCircle, ChevronDown, CheckCircle2 } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'آیا گزارش کارشناسی CarDamage AI مورد تایید شرکت‌های بیمه و مراجع قضایی است؟',
      a: 'بله؛ سامانه کاردمیج بر اساس فرمت استاندارد ابلاغی شورای عالی بیمه و چارچوب مورد قبول ارزیابان خسارت تدوین شده است. خروجی رسمی PDF شامل کیوآرکد و امضای دیجیتال بوده و می‌تواند به عنوان مستند ضمیمه در تشکیل پرونده‌های بیمه بدنه و شخص ثالث به شرکت‌های بیمه طرف قرارداد ارائه گردد.',
    },
    {
      q: 'هوش مصنوعی چگونه هزینه‌های صافکاری، نقاشی و قطعات یدکی را محاسبه می‌کند؟',
      a: 'سامانه به پایگاه داده بلادرنگ نرخ‌نامه مصوب اتحادیه صنف تعمیرکاران، صافکاران و نقاشان خودرو و همچنین آخرین لیست قیمت قطعات شرکتی (ایساکو، سایپایدک و واردکنندگان مجاز) متصل است. سیستم با محاسبه مساحت و عمق فرورفتگی، اجرت PDR و لیسه‌گیری را به تفکیک استخراج می‌نماید.',
    },
    {
      q: 'آیا برای تحلیل خسارت، نیاز به دوربین عکاسی حرفه‌ای است؟',
      a: 'خیر؛ الگوریتم‌های بینایی ماشین ما بر روی صدها هزار تصویر تلفن‌های هوشمند معمولی بهینه‌سازی شده‌اند. کافی است طبق راهنمای عکاسی، در نور مناسب روز و از فاصله ۲ متری از بخش آسیب‌دیده خودرو عکاسی کنید.',
    },
    {
      q: 'نحوه محاسبه افت قیمت خودرو پس از تصادف به چه صورت است؟',
      a: 'افت قیمت تابعی از سال ساخت، مدل، ارزش روز خودرو در بازار، رنگ‌شدگی یا تعویض قطعات کلیدی (مانند کاپوت، گلگیر، درب‌ها و ستون‌ها) است. مدل محاسباتی ما طبق رویه کارشناسان رسمی دادگستری، درصد دقیق افت و ارزش ریالی کاهش قیمت خودرو را برآورد می‌کند.',
    },
    {
      q: 'آیا صدمات پنهان زیر سپر و شاسی خودرو نیز تشخیص داده می‌شوند؟',
      a: 'هوش مصنوعی با تحلیل جهت و انرژی بردار ضربه (Impact Vector Analysis)، احتمال انتقال آسیب به سرشاسی‌ها، سینی فن، رادیاتور و شاسی کف را پیش‌بینی کرده و در بخش پایش سازه، هشدارهای لازم را به مالک و کارشناس اعلام می‌کند.',
    },
    {
      q: 'آیا تصاویر خودرو و اطلاعات پلاک محرمانه نگهداری می‌شوند؟',
      a: 'کاملاً. کلیه ارتباطات به صورت رمزنگاری سرتاسری (SSL/TLS 256-bit) ذخیره شده و تصاویر تنها در اختیار مالک پرونده و مراجع بیمه‌ای ذی‌صلاح قرار می‌گیرد.',
    },
  ];

  return (
    <section id="faq-section" className="scroll-mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Header */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>پاسخ به سوالات پرتکرار</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          سوالات متداول ارزیابی و خسارت هوشمند خودرو
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto">
          پاسخ کارشناسان به پرسش‌های رایج رانندگان و بیمه‌گذاران درباره دقت هوش مصنوعی، اعتبار حقوقی و روند پرداخت خسارت
        </p>
      </div>

      {/* Accordion */}
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-slate-900 border-cyan-500/40 shadow-lg shadow-cyan-500/5'
                  : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-right cursor-pointer"
              >
                <span className="text-sm sm:text-base font-bold text-white flex items-center gap-2.5">
                  <span className={`w-2 h-2 rounded-full transition-colors ${isOpen ? 'bg-cyan-400' : 'bg-slate-600'}`}></span>
                  <span>{faq.q}</span>
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-cyan-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80">
                  <div className="flex items-start gap-2 pt-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-1" />
                    <p>{faq.a}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
};
