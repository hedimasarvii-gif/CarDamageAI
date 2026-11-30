import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Flame, 
  Maximize2, 
  Minimize2, 
  Crosshair, 
  Layers
} from 'lucide-react';
import { AnalysisResult, DamageBox } from '../types/damage';
import { IranianPlate } from './IranianPlate';
import { toPersianDigits, formatPercent } from '../utils/persianNumbers';

interface DamageImageInspectorProps {
  result: AnalysisResult;
  selectedBoxId?: string | null;
  onSelectBox: (boxId: string | null) => void;
}

export const DamageImageInspector: React.FC<DamageImageInspectorProps> = ({
  result,
  selectedBoxId,
  onSelectBox,
}) => {
  const [showBoxes, setShowBoxes] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hoveredBox, setHoveredBox] = useState<DamageBox | null>(null);

  const activeBox = result.boxes.find((b) => b.id === selectedBoxId) || hoveredBox;

  return (
    <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-6 flex flex-col justify-center' : ''}`}>
      
      {/* Top Banner: Detected Damage Type */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5 sm:mt-0">
            <Crosshair className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <span className="text-xs font-semibold text-cyan-400 block">
              نوع خسارت شناسایی‌شده (تشخیص هوش مصنوعی):
            </span>
            <h3 className="text-base sm:text-lg font-black text-white mt-0.5">
              {result.detectedDamageTitle}
            </h3>
          </div>
        </div>

        {/* Iranian License Plate */}
        <div className="self-end sm:self-auto flex items-center gap-2">
          <IranianPlate plate={result.vehicle.plateNumber} size="md" />
        </div>
      </div>

      {/* Main Image Viewer Container */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
        
        {/* Controls Bar at top */}
        <div className="absolute top-4 right-4 left-4 z-20 flex items-center justify-between pointer-events-none">
          
          {/* Status Badge */}
          <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800 text-xs text-slate-300 font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>مدل: {result.aiModelName}</span>
          </div>

          {/* Action Toggles */}
          <div className="pointer-events-auto flex items-center gap-2 bg-slate-950/80 backdrop-blur-md p-1 rounded-2xl border border-slate-800">
            <button
              onClick={() => setShowBoxes(!showBoxes)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                showBoxes
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="نمایش یا عدم نمایش کادرهای تشخیصی هوش مصنوعی"
            >
              {showBoxes ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>کادرهای هوش مصنوعی</span>
            </button>

            <button
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                showHeatmap
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-white'
              }`}
              title="نمایش نقشه حرارتی نقاط با بیشترین تغییر شکل هندسی"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>نقشه حرارتی (Heatmap)</span>
            </button>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title={isFullscreen ? 'خروج از تمام‌صفحه' : 'نمایش تمام‌صفحه'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Image and Overlays */}
        <div className="relative w-full max-h-[580px] min-h-[380px] bg-slate-950 flex items-center justify-center overflow-hidden">
          <img
            src={result.imageUrl}
            alt="تصویر کارشناسی آسیب خودرو"
            className="w-full h-full object-cover max-h-[580px]"
          />

          {/* Heatmap Simulation Overlay */}
          {showHeatmap && (
            <div className="absolute inset-0 pointer-events-none mix-blend-color-dodge opacity-70 bg-gradient-radial from-red-500/60 via-amber-500/30 to-transparent">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_50%,rgba(239,68,68,0.7),transparent_50%)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_60%,rgba(245,158,11,0.5),transparent_40%)]"></div>
            </div>
          )}

          {/* AI Bounding Boxes */}
          {showBoxes &&
            result.boxes.map((box) => {
              const isSelected = selectedBoxId === box.id;
              const isHovered = hoveredBox?.id === box.id;
              const active = isSelected || isHovered;

              return (
                <div
                  key={box.id}
                  onClick={() => onSelectBox(isSelected ? null : box.id)}
                  onMouseEnter={() => setHoveredBox(box)}
                  onMouseLeave={() => setHoveredBox(null)}
                  style={{
                    top: `${box.top}%`,
                    left: `${box.left}%`,
                    width: `${box.width}%`,
                    height: `${box.height}%`,
                    borderColor: box.color || '#06b6d4',
                  }}
                  className={`absolute border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    active
                      ? 'border-4 shadow-[0_0_25px_rgba(6,182,212,0.6)] bg-cyan-500/20 scale-[1.02] z-30'
                      : 'bg-black/10 hover:bg-black/20 z-10'
                  }`}
                >
                  {/* Bounding box header tag in Persian */}
                  <div
                    style={{ backgroundColor: box.color || '#06b6d4' }}
                    className="absolute -top-7 right-0 text-[11px] font-black text-slate-950 px-2 py-0.5 rounded shadow-md flex items-center gap-1.5 whitespace-nowrap z-30 pointer-events-none select-none"
                  >
                    <span>{box.label}</span>
                    <span className="opacity-80 font-mono text-[10px]">
                      {formatPercent(box.confidence)}
                    </span>
                  </div>

                  {/* Corner targets */}
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white pointer-events-none"></div>
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white pointer-events-none"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-white pointer-events-none"></div>
                </div>
              );
            })}

          {/* Active Box floating detail card */}
          {activeBox && showBoxes && (
            <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:max-w-xs z-30 p-3 rounded-2xl bg-slate-950/90 backdrop-blur-xl border border-cyan-500/40 shadow-2xl text-right animate-fade-in">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{activeBox.label}</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono">
                  {formatPercent(activeBox.confidence)}
                </span>
              </div>
              <div className="mt-1.5 text-xs text-slate-300">
                <span className="text-slate-400">نوع آسیب: </span>
                <span className="font-semibold text-slate-100">{activeBox.damageType}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                <span>شدت آسیب:</span>
                <span className="font-bold text-amber-400">{activeBox.severity}</span>
              </div>
            </div>
          )}

        </div>

        {/* Footer info in image panel */}
        <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>
              تعداد نواحی آسیب‌دیده شناسایی‌شده: <strong className="text-white">{toPersianDigits(result.boxes.length)} ناحیه</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px]">برای مشاهده جزئیات، روی هر کادر آسیب در تصویر کلیک کنید.</span>
          </div>
        </div>

      </div>

    </div>
  );
};
