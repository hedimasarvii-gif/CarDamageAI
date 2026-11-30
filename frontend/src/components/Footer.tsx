import React from 'react';
import { 
  Car, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Heart, 
  Cpu
} from 'lucide-react';
import { toPersianDigits } from '../utils/persianNumbers';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/95 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-cyan-500/20">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-black text-white block">
                  CarDamage <span className="text-cyan-400">AI</span>
                </span>
                <span className="text-[11px] text-slate-500">
                  سامانه هوشمند ارزیابی خسارت خودرو
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed text-xs">
              اولین پلتفرم بومی ارزیابی و کارشناسی هوشمند آسیب‌های تصادفات خودرو در ایران مبتنی بر بینایی ماشین و شبکه عصبی یادگیری عمیق.
            </p>

            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono">
              <Cpu className="w-4 h-4" />
              <span>موتور هوش مصنوعی اختصاصی DeepVision-AutoIR</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">خدمات تخصصی</h4>
            <ul className="space-y-2">
              <li>
                <a href="#upload-section" className="hover:text-cyan-400 transition-colors">
                  تشخیص هوشمند خسارت خودرو
                </a>
              </li>
              <li>
                <a href="#results-section" className="hover:text-cyan-400 transition-colors">
                  برآورد بلادرنگ هزینه قطعات و اجرت
                </a>
              </li>
              <li>
                <a href="#results-section" className="hover:text-cyan-400 transition-colors">
                  محاسبه آنلاین افت قیمت بازار
                </a>
              </li>
              <li>
                <a href="#results-section" className="hover:text-cyan-400 transition-colors">
                  پایش سلامت ساختاری و شاسی
                </a>
              </li>
              <li>
                <a href="#results-section" className="hover:text-cyan-400 transition-colors">
                  صدور کارنامه دیجیتال کارشناسی PDF
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Insurance Partners */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">بیمه‌های همکار</h4>
            <div className="flex flex-wrap gap-2 text-[11px]">
              {[
                'بیمه ایران',
                'بیمه آسیا',
                'بیمه دانا',
                'بیمه البرز',
                'بیمه کوثر',
                'بیمه معلم',
                'بیمه پاسارگاد',
                'بیمه سامان',
              ].map((ins) => (
                <span
                  key={ins}
                  className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
                >
                  {ins}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 pt-1">
              امکان ارسال خودکار مستندات خسارت به سامانه آنلاین شرکت‌های بیمه‌گر
            </p>
          </div>

          {/* Col 4: Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">پشتیبانی و ارتباط</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>مرکز تماس ۲۴ ساعته: {toPersianDigits('021-88294000')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span className="font-mono" dir="ltr">support@cardamage-ai.ir</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>تهران، پارک فناوری پردیس، مرکز هوش مصنوعی</span>
              </div>
              <div className="flex items-center gap-1.5 pt-2 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>دارای نماد اعتماد الکترونیکی و امنیت سایبری</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {toPersianDigits('1404')} تمامی حقوق مادی و معنوی این سامانه متعلق به شرکت فناوری کاردمیج AI می‌باشد.
          </div>
          <div className="flex items-center gap-1">
            <span>طراحی‌شده با هوش مصنوعی و بینایی کامپیوتر</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" />
            <span>برای هموطنان گرامی</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
