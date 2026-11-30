import { useState } from 'react';
import confetti from 'canvas-confetti';
import { LiveRepairEstimate } from './components/LiveRepairEstimate';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ImageUploadArea } from './components/ImageUploadArea';
import { ScanningOverlay } from './components/ScanningOverlay';
import { DamageSummaryCards } from './components/DamageSummaryCards';
import { DamageImageInspector } from './components/DamageImageInspector';
import { DamagedPartsTable } from './components/DamagedPartsTable';
import { RepairCostCalculator } from './components/RepairCostCalculator';
import { StructuralRiskSection } from './components/StructuralRiskSection';
import { OfficialPdfReportModal } from './components/OfficialPdfReportModal';
import { InsuranceClaimModal } from './components/InsuranceClaimModal';
import { PhotoGuideModal } from './components/PhotoGuideModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

import { SAMPLE_CASES } from './data/sampleCases';
import type { AnalysisResult, PresetSample } from './types/damage';
import type { UploadMetadata } from './utils/aiAnalysisSimulator';

import {
  Wrench,
  Receipt,
  Compass,
  ShieldCheck,
  Download,
  Share2,
  Building2,
  CheckCircle2,
  RotateCcw,
  Sparkles
} from 'lucide-react';

type Detection = {
  class_id: number;
  class_name: string;
  confidence: number;
  bbox: number[];
};

type LiveAnalysisResponse = {
  success: boolean;
  filename: string;
  total_detections: number;
  detections: Detection[];
  annotated_image: string;
  message: string;
};

const damageLabels: Record<string, string> = {
  dent: 'فرورفتگی',
  scratch: 'خط و خش',
  crack: 'ترک',
  'glass shatter': 'شکستگی شیشه',
  'lamp broken': 'شکستگی چراغ',
  'tire flat': 'پنچری لاستیک'
};

export default function App() {
  const [currentResult, setCurrentResult] = useState<AnalysisResult>(
    SAMPLE_CASES[0].result
  );

  const [activePresetId, setActivePresetId] = useState<string>(
    SAMPLE_CASES[0].id
  );

  const [isScanning, setIsScanning] = useState(false);
  const [scanImageUrl, setScanImageUrl] = useState<string | null>(null);
  const [pendingResult, setPendingResult] = useState<AnalysisResult | null>(null);

  const [realAnalysis, setRealAnalysis] =
    useState<LiveAnalysisResponse | null>(null);

  const [selectedBoxId, setSelectedBoxId] = useState<string | null>(null);

  const [activeTab, setActiveTab] =
    useState<'parts' | 'costs' | 'structure'>('parts');

  // Modals and Notifications
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [showInsuranceModal, setShowInsuranceModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);

    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Select a predefined sample
  const handleSelectPreset = (preset: PresetSample) => {
    setRealAnalysis(null);
    setActivePresetId(preset.id);
    setScanImageUrl(preset.imageUrl);
    setPendingResult(preset.result);
    setIsScanning(true);
  };

  // Send uploaded image to the Python YOLO backend
  const handleAnalyzeUploadedImage = async (
    file: File,
    imageUrl: string,
    meta: UploadMetadata
  ) => {
    setActivePresetId('');
    setScanImageUrl(imageUrl);
    setRealAnalysis(null);
    setIsScanning(false);

    try {
      const formData = new FormData();

      formData.append('file', file);
      formData.append('metadata', JSON.stringify(meta));

      const response = await fetch('http://127.0.0.1:8000/analyze', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'خطا در ارسال تصویر');
      }

      setRealAnalysis(data as LiveAnalysisResponse);

      showToast('تحلیل تصویر با موفقیت انجام شد.');

      setTimeout(() => {
        document
          .getElementById('live-analysis-section')
        ?.scrollIntoView({ behavior: 'smooth' });
      }, 300);

    } catch (error) {
      console.error('Upload error:', error);

      showToast(
        error instanceof Error
          ? error.message
          : 'خطا در ارتباط با سرور پایتون'
      );
    }
  };

  // Complete sample analysis animation
  const handleScanComplete = () => {
    setIsScanning(false);

    if (pendingResult) {
      setCurrentResult(pendingResult);
      setPendingResult(null);
    }

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#06b6d4', '#3b82f6', '#10b981']
      });
    } catch {
      // Ignore confetti errors
    }

    showToast('تحلیل نمونه با موفقیت تکمیل شد.');

    setTimeout(() => {
      document
        .getElementById('results-section')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('لینک پرونده کارشناسی در کلیپ‌بورد کپی گردید.');
    } else {
      showToast('شناسه پیگیری پرونده: ' + currentResult.trackingCode);
    }
  };

  const handleInsuranceSubmitSuccess = (trackingNumber: string) => {
    setShowInsuranceModal(false);
    showToast(`پرونده با کد رهگیری ${trackingNumber} به سامانه بیمه ارسال شد.`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-slate-950">

      {/* Persian Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-bold shadow-2xl flex items-center gap-2.5 backdrop-blur-xl animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        onNewScanClick={() => {
          document
            .getElementById('upload-section')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenGuide={() => setShowGuideModal(true)}
        onSelectSample={() => {
          document
            .getElementById('upload-section')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Content */}
      <main className="flex-1">

        {/* Hero Section */}
        <HeroSection
          onUploadClick={() => {
            document
              .getElementById('upload-section')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onExplorePresets={() => {
            document
              .getElementById('upload-section')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Upload Hub and Preset Carousel */}
        <ImageUploadArea
          onAnalyzeUploadedImage={handleAnalyzeUploadedImage}
          onSelectPreset={handleSelectPreset}
          activePresetId={activePresetId}
          isScanning={isScanning}
        />

        {/* Real YOLO Analysis Result */}
        {realAnalysis && (
          <section
            id="live-analysis-section"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
          >
            <div className="bg-slate-900 border border-cyan-500/30 rounded-3xl p-5 sm:p-8 space-y-6">

              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-cyan-400" />
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    نتیجه واقعی تحلیل هوش مصنوعی YOLO
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    نتیجه پردازش تصویر توسط مدل آموزش‌دیده CarDamageAI
                  </p>
                </div>
              </div>

              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800">
                <p className="text-slate-400 text-sm mb-2">
                  تعداد خسارت‌های شناسایی‌شده
                </p>
                <p className="text-4xl font-black text-cyan-400">
                  {realAnalysis.total_detections}
                </p>
              </div>

              <div>
                <h3 className="text-white font-bold mb-3">
                  تصویر پردازش‌شده
                </h3>

                <img
                  src={realAnalysis.annotated_image}
                  alt="تصویر تحلیل‌شده خودرو توسط YOLO"
                  className="w-full max-w-4xl mx-auto rounded-2xl border border-slate-700"
                />
              </div>

              <div>
                <h3 className="text-white font-bold mb-4">
                  جزئیات خسارت‌های شناسایی‌شده
                </h3>

                {realAnalysis.detections.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {realAnalysis.detections.map((detection, index) => (
                      <div
                        key={`${detection.class_id}-${index}`}
                        className="bg-slate-950 border border-slate-800 rounded-2xl p-5"
                      >
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <span className="text-white font-bold">
                            {damageLabels[detection.class_name] ||
                              detection.class_name}
                          </span>

                          <span className="text-cyan-400 text-sm font-bold">
                            {Math.round(detection.confidence * 100)}٪
                          </span>
                        </div>

                        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-cyan-400 h-full rounded-full"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.max(0, detection.confidence * 100)
                              )}%`
                            }}
                          />
                        </div>

                        <p className="text-xs text-slate-500 mt-3">
                          میزان اطمینان مدل از این تشخیص
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 text-center">
                    <p className="text-slate-300">
                      مدل در این تصویر خسارتی با اطمینان کافی شناسایی نکرد.
                    </p>
                  </div>
                )}
              </div>
              <p className="text-xs text-slate-500 leading-6">
  توجه: درصدهای بالا میزان اطمینان مدل در تشخیص هر مورد هستند،
  نه میزان شدت خسارت. هزینه‌ها برآورد اولیه و قابل ویرایش هستند.
</p>

{/* Live Repair Cost Estimation */}
<div className="pt-4">
  <LiveRepairEstimate
    detections={realAnalysis.detections}
  />
</div>
            </div>
          </section>
        )}

        {/* AI Scanning Overlay */}
        {isScanning && scanImageUrl && (
          <ScanningOverlay
            imageUrl={scanImageUrl}
            onScanComplete={handleScanComplete}
          />
        )}

        {/* Sample Detailed Results */}
        {!realAnalysis && (
          <section
            id="results-section"
            className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
          >

            {/* Section Title and Action Buttons */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>خروجی سامانه بینایی ماشین کاردمیج</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white">
                  کارنامه نمونه تشخیص و برآورد خسارت خودرو

</h2>

                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  شماره پرونده:
                  <strong className="text-slate-200 font-mono">
                    {' '}{currentResult.trackingCode}
                  </strong>
                  {' '}| تاریخ ارزیابی:
                  <span className="text-slate-200">
                    {' '}{currentResult.inspectionDate}
                  </span>
                </p>
              </div>

              {/* Top Action Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setShowPdfModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs sm:text-sm shadow-md shadow-cyan-500/20 flex items-center gap-2 cursor-pointer transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>دانلود گزارش PDF</span>
                </button>

                <button
                  onClick={() => setShowInsuranceModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/30 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <span>ارسال به بیمه</span>
                </button>

                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                  title="اشتراک‌گذاری گزارش"
                >
                  <Share2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    document
                      .getElementById('upload-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
                  title="اسکن خودروی جدید"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Summary Cards */}
            <DamageSummaryCards result={currentResult} />

            {/* Image Damage Inspector */}
            <DamageImageInspector
              result={currentResult}
              selectedBoxId={selectedBoxId}
              onSelectBox={setSelectedBoxId}
            />

            {/* Deep Dive Navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-1">
              <button
                onClick={() => setActiveTab('parts')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'parts'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Wrench className="w-4 h-4" />
                <span>قطعات آسیب‌دیده ({currentResult.damagedParts.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('costs')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'costs'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >

<Receipt className="w-4 h-4" />
                <span>پیش‌فاکتور و ریزهزینه‌های اتحادیه</span>
              </button>

              <button
                onClick={() => setActiveTab('structure')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'structure'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Compass className="w-4 h-4" />
                <span>پایش سلامت سازه و شاسی</span>
              </button>
            </div>

            {/* Tab Views */}
            {activeTab === 'parts' && (
              <DamagedPartsTable
                parts={currentResult.damagedParts}
                selectedBoxId={selectedBoxId}
                onSelectBox={setSelectedBoxId}
              />
            )}

            {activeTab === 'costs' && (
              <RepairCostCalculator
                result={currentResult}
                onOpenPdf={() => setShowPdfModal(true)}
                onOpenInsurance={() => setShowInsuranceModal(true)}
              />
            )}

            {activeTab === 'structure' && (
              <StructuralRiskSection result={currentResult} />
            )}

            {/* Bottom Fast Action Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-blue-950/30 to-slate-900 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-right">
                <span className="text-xs font-bold text-cyan-400 flex items-center justify-center sm:justify-start gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>تاییدیه نهایی کارشناسی هوش مصنوعی</span>
                </span>

                <h4 className="text-base sm:text-lg font-black text-white">
                  نیاز به کارشناسی حضوری تکمیلی یا تاییدیه خسارت بیمه دارید؟
                </h4>

                <p className="text-xs text-slate-400">
                  گزارش نمونه را دانلود کنید یا اطلاعات آن را بررسی کنید.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowPdfModal(true)}
                  className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>دانلود گزارش PDF</span>
                </button>

                <button
                  onClick={() => setShowInsuranceModal(true)}
                  className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  <span>تشکیل پرونده خسارت</span>
                </button>
              </div>
            </div>

          </section>
        )}

        {/* Persian FAQ Section */}
        <FaqSection />

      </main>

      {/* Footer */}
      <Footer />

      {/* Official PDF Inspection Report Modal */}
      {showPdfModal && !realAnalysis && (
        <OfficialPdfReportModal
          result={currentResult}
          onClose={() => setShowPdfModal(false)}
          onShare={handleShare}
        />
      )}

      {/* Online Insurance Claim Modal */}
      {showInsuranceModal && !realAnalysis && (
        <InsuranceClaimModal
          result={currentResult}
          onClose={() => setShowInsuranceModal(false)}
          onSubmitSuccess={handleInsuranceSubmitSuccess}
        />
      )}

      {/* Photo Standard Guide Modal */}
      {showGuideModal && (
        <PhotoGuideModal
          onClose={() => setShowGuideModal(false)}
        />
      )}

    </div>
  );
}
