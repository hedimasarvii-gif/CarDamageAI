import React from 'react';
import { toPersianDigits } from '../utils/persianNumbers';

interface IranianPlateProps {
  plate: {
    firstTwo: string;
    letter: string;
    threeDigits: string;
    provinceCode: string;
  };
  size?: 'sm' | 'md' | 'lg';
}

export const IranianPlate: React.FC<IranianPlateProps> = ({ plate, size = 'md' }) => {
  const isSm = size === 'sm';
  const isLg = size === 'lg';

  const containerClasses = isSm
    ? 'h-7 text-xs px-1 border rounded'
    : isLg
    ? 'h-11 text-base px-2.5 border-2 rounded-lg'
    : 'h-9 text-sm px-2 border-2 rounded-md';

  return (
    <div
      dir="ltr"
      className={`inline-flex items-center bg-white text-slate-900 font-bold border-slate-900 shadow-sm select-none tracking-tight ${containerClasses}`}
      title="پلاک ملی جمهوری اسلامی ایران"
    >
      {/* Left blue strip with Iran flag and I.R. IRAN */}
      <div className="flex flex-col items-center justify-between bg-blue-700 text-white px-1 py-0.5 rounded-sm mr-1.5 h-[80%] text-[8px] leading-none">
        <div className="flex flex-col w-3 h-2 overflow-hidden rounded-[1px] border border-white/40">
          <div className="h-1/3 bg-emerald-600"></div>
          <div className="h-1/3 bg-white"></div>
          <div className="h-1/3 bg-red-600"></div>
        </div>
        <span className="font-sans font-black text-[7px] tracking-tighter">I.R.</span>
        <span className="font-sans font-black text-[6px] tracking-tighter">IRAN</span>
      </div>

      {/* Main plate digits and letter */}
      <div className="flex items-center space-x-1 px-1 font-black text-slate-950">
        <span>{toPersianDigits(plate.firstTwo)}</span>
        <span className="px-1 text-blue-900 font-extrabold">{plate.letter}</span>
        <span>{toPersianDigits(plate.threeDigits)}</span>
      </div>

      {/* Right side box with IRAN and city/province code */}
      <div className="flex flex-col items-center justify-center border-l-2 border-slate-900 pl-1.5 ml-1 text-slate-950 leading-tight">
        <span className="text-[9px] font-medium text-slate-700">ایران</span>
        <span className="text-xs font-black">{toPersianDigits(plate.provinceCode.replace('ایران', '').trim())}</span>
      </div>
    </div>
  );
};
