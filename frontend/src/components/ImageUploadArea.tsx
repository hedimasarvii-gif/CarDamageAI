import React, { useState, useRef } from 'react';
import { 
  Upload, 
  Camera, 
  Image as ImageIcon, 
  Sparkles, 
  SlidersHorizontal, 
  AlertCircle,
  Car,
  ChevronDown,
  Info
} from 'lucide-react';
import { SAMPLE_CASES } from '../data/sampleCases';
import { PresetSample } from '../types/damage';
import { UploadMetadata } from '../utils/aiAnalysisSimulator';

interface ImageUploadAreaProps {
  onAnalyzeUploadedImage: (
    file: File,
    imageUrl: string,
    meta: UploadMetadata
  ) => void;

  onSelectPreset: (preset: PresetSample) => void;

  activePresetId?: string;
  isScanning: boolean;
}

export const ImageUploadArea: React.FC<ImageUploadAreaProps> = ({
  onAnalyzeUploadedImage,
  onSelectPreset,
  activePresetId,
  isScanning,
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFileUrl, setSelectedFileUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  // Optional vehicle metadata
  const [brand, setBrand] = useState('ایران خودرو');
  const [model, setModel] = useState('دنا پلاس توربو');
  const [impactZone, setImpactZone] = useState<'جلو خودرو' | 'عقب خودرو' | 'پهلوی راست' | 'پهلوی چپ' | 'سقف و شیشه‌ها'>('جلو خودرو');
  const [plateFirstTwo, setPlateFirstTwo] = useState('۳۸');
  const [plateLetter, setPlateLetter] = useState('ب');
  const [plateThreeDigits, setPlateThreeDigits] = useState('۶۱۹');
  const [plateProvince, setPlateProvince] = useState(' ایران ۴۴');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file) return;
  
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('لطفاً یک فایل JPG، PNG یا WEBP انتخاب کنید.');
      return;
    }
  
    const url = URL.createObjectURL(file);
  
    setSelectedFile(file);
    setSelectedFileUrl(url);
    setFileName(file.name);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleTriggerAnalysis = () => {
    if (!selectedFile || !selectedFileUrl) return;
  
    onAnalyzeUploadedImage(selectedFile, selectedFileUrl, {
      brand,
      model,
      impactZone,
      plateFirstTwo,
      plateLetter,
      plateThreeDigits,
      plateProvince,
    });
  };

  return (
    <section id="upload-section" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs sm:text-sm font-semibold mb-1">
            <Sparkles className="w-4 h-4" />
            <span>ورودی هوشمند پردازش تصویر</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            تصویر خودروی خود را بارگذاری کنید
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            یک عکس از نمای آسیب‌دیده خودرو بارگذاری کنید یا یکی از نمونه‌های واقعی تصادفات را انتخاب نمایید.
          </p>
        </div>

        {/* Advanced metadata toggle button */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>مشخصات تکمیلی خودرو</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Optional Metadata Box (Accordion) */}
      {showAdvanced && (
        <div className="mb-6 p-5 rounded-2xl bg-slate-900/70 border border-cyan-500/20 backdrop-blur-md animate-fade-in space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 pb-2 border-b border-slate-800">
            <Car className="w-4 h-4" />
            <span>مشخصات اختصاصی برای ثبت دقیق‌تر در گزارش رسمی بیمه</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {/* Brand */}
            <div>
              <label className="block text-slate-400 mb-1 font-medium">سازنده / برند خودرو:</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 text-xs"
              >
                <option value="ایران خودرو">ایران خودرو</option>
                <option value="سایپا">سایپا</option>
                <option value="بهمن موتور">بهمن موتور</option>
                <option value="مدیران خودرو (فونیکس / ام‌وی‌ام)">مدیران خودرو (فونیکس / MVM)</option>
                <option value="کرمان موتور (جک / کی‌ام‌سی)">کرمان موتور (JAC / KMC)</option>
                <option value="هیوندای / کیا">هیوندای / کیا</option>
                <option value="تویوتا">تویوتا</option>
                <option value="سایر خودروها">سایر وارداتی و مونتاژی</option>
              </select>
            </div>

            {/* Model */}
            <div>
              <label className="block text-slate-400 mb-1 font-medium">مدل خودرو:</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="مثلاً: دنا پلاس، تارا، ۲۰۷، دیگنیتی..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 text-xs"
              />
            </div>

            {/* Impact Zone */}
            <div>
              <label className="block text-slate-400 mb-1 font-medium">محدوده اصلی ضربه:</label>
              <select
                value={impactZone}
                onChange={(e) => setImpactZone(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500 text-xs"
              >
                <option value="جلو خودرو">جلو خودرو (سپر، کاپوت، چراغ‌ها)</option>
                <option value="عقب خودرو">عقب خودرو (سپر عقب، صندوق، چراغ خطر)</option>
                <option value="پهلوی راست">پهلوی راست (درب‌ها، رکاب، گلگیر)</option>
                <option value="پهلوی چپ">پهلوی چپ (درب راننده، گلگیر)</option>
                <option value="سقف و شیشه‌ها">سقف، شیشه جلو یا سانروف</option>
              </select>
            </div>

            {/* Iranian Plate custom input */}
            <div>
              <label className="block text-slate-400 mb-1 font-medium">شماره پلاک ملی:</label>
              <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl p-1 text-center" dir="ltr">
                <input
                  type="text"
                  value={plateProvince}
                  onChange={(e) => setPlateProvince(e.target.value)}
                  placeholder="ایران ۴۴"
                  className="w-16 bg-slate-900 border-none rounded text-center text-xs text-slate-200 py-1"
                />
                <input
                  type="text"
                  maxLength={3}
                  value={plateThreeDigits}
                  onChange={(e) => setPlateThreeDigits(e.target.value)}
                  placeholder="۶۱۹"
                  className="w-12 bg-slate-900 border-none rounded text-center text-xs text-slate-200 py-1"
                />
                <input
                  type="text"
                  maxLength={1}
                  value={plateLetter}
                  onChange={(e) => setPlateLetter(e.target.value)}
                  placeholder="ب"
                  className="w-8 bg-slate-900 border-none rounded text-center text-xs text-cyan-400 py-1 font-bold"
                />
                <input
                  type="text"
                  maxLength={2}
                  value={plateFirstTwo}
                  onChange={(e) => setPlateFirstTwo(e.target.value)}
                  placeholder="۳۸"
                  className="w-10 bg-slate-900 border-none rounded text-center text-xs text-slate-200 py-1"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Upload Dropzone & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Interactive Dropzone (8 cols) */}
        <div className="lg:col-span-8">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`relative rounded-3xl border-2 border-dashed transition-all duration-300 p-6 sm:p-10 text-center flex flex-col items-center justify-center min-h-[340px] bg-gradient-to-b from-slate-900/60 to-slate-950/80 backdrop-blur-xl ${
              dragOver
                ? 'border-cyan-400 bg-cyan-950/20 shadow-2xl shadow-cyan-500/20 scale-[0.99]'
                : selectedFileUrl
                ? 'border-emerald-500/50 bg-slate-900/80'
                : 'border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/80'
            }`}
          >
            {/* Hidden inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFile(e.target.files[0]);
                }
              }}
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFile(e.target.files[0]);
                }
              }}
            />

            {selectedFileUrl ? (
              /* Selected Image Preview before scan */
              <div className="w-full flex flex-col items-center space-y-4">
                <div className="relative max-h-56 rounded-2xl overflow-hidden border border-emerald-500/40 shadow-xl group">
                  <img
                    src={selectedFileUrl}
                    alt="پیش‌نمایش تصویر بارگذاری‌شده"
                    className="max-h-56 object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-xs font-bold border border-slate-700"
                    >
                      تغییر عکس
                    </button>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-xs font-semibold text-emerald-400 block mb-1">
                    تصویر با موفقیت دریافت شد
                  </span>
                  <span className="text-xs text-slate-400 font-mono" dir="ltr">
                    {fileName || 'uploaded-car-image.jpg'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    disabled={isScanning}
                    onClick={handleTriggerAnalysis}
                    className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>تحلیل خسارت خودرو</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedFileUrl(null);
                      setFileName('');
                    }}
                    className="px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800 transition-colors"
                  >
                    انصراف و انتخاب مجدد
                  </button>
                </div>
              </div>
            ) : (
              /* Empty dropzone state */
              <div className="flex flex-col items-center space-y-4 max-w-md">
                <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-indigo-500/20 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Upload className="w-9 h-9 text-cyan-400 animate-bounce" />
                  <div className="absolute -inset-1 rounded-3xl bg-cyan-500/20 blur-md -z-10"></div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-base sm:text-lg font-bold text-white">
                    عکس خسارت خودرو را بکشید و اینجا رها کنید
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400">
                    یا با استفاده از دکمه‌های زیر، فایل را از گالری انتخاب کرده یا عکاسی نمایید.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md shadow-cyan-500/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4 text-slate-950" />
                    <span>انتخاب عکس از دستگاه</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-cyan-400" />
                    <span>عکاسی مستقیم با دوربین</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-2">
                  <Info className="w-3.5 h-3.5 text-slate-400" />
                  <span>فرمت‌های مجاز: JPG, PNG, WEBP (حداکثر ۲۰ مگابایت)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Presets Carousel / Quick Cases (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>نمونه‌های آماده تست هوش مصنوعی:</span>
            </span>
            <span className="text-[11px] text-slate-500">۴ مورد واقعی</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {SAMPLE_CASES.map((sample) => {
              const isActive = activePresetId === sample.id;
              return (
                <div
                  key={sample.id}
                  onClick={() => onSelectPreset(sample)}
                  className={`group relative p-2.5 rounded-2xl border transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-cyan-950/40 border-cyan-500 shadow-lg shadow-cyan-500/10'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-950 border border-slate-800">
                    <img
                      src={sample.thumbnailUrl}
                      alt={sample.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {isActive && (
                      <div className="absolute inset-0 bg-cyan-500/20 flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 text-right">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <h4 className="text-xs font-bold text-slate-100 truncate group-hover:text-cyan-400 transition-colors">
                        {sample.title}
                      </h4>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                        sample.result.overallSeverity === 'شدید' || sample.result.overallSeverity === 'بحرانی'
                          ? 'bg-red-500/20 text-red-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}>
                        {sample.result.overallSeverity}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-1">
                      {sample.description}
                    </p>

                    <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                      <span>دقت: {sample.result.aiConfidenceScore}٪</span>
                      <span>•</span>
                      <span className="text-cyan-400 font-medium">کلیک برای تحلیل</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
            <span>
              نکته: برای بررسی عملکرد بدون بارگذاری فایل، روی هر یک از نمونه‌های بالا کلیک کنید تا آنالیز بلادرنگ اجرا شود.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
