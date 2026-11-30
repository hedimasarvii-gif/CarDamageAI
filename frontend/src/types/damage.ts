export type DamageSeverityLevel = 'خفیف' | 'متوسط' | 'شدید' | 'بحرانی';

export type RepairAction = 
  | 'تعویض قطعه'
  | 'صافکاری پی‌دی‌آر (PDR)'
  | 'صافکاری سنتی و شاسی‌کشی'
  | 'رنگ‌آمیزی کوره‌ای'
  | 'ترمیم و جوش پلاستیک'
  | 'پولیش و لیسه‌گیری';

export interface DamageBox {
  id: string;
  label: string;
  damageType: string;
  severity: DamageSeverityLevel;
  confidence: number;
  // Box coordinates as percentages for responsive overlay
  top: number;
  left: number;
  width: number;
  height: number;
  color?: string;
}

export interface DamagedPart {
  id: string;
  name: string;
  category: 'بدنه بیرونی' | 'سیستم روشنایی' | 'شاسی و ساختار' | 'شیشه‌ها' | 'تزئینات و آینه‌ها';
  damageType: string; // نوع خسارت شناسایی‌شده
  severity: DamageSeverityLevel;
  confidence: number; // درصد اطمینان هوش مصنوعی
  action: RepairAction;
  estimatedPartCost: number; // هزینه قطعه به تومان
  estimatedLaborCost: number; // هزینه اجرت به تومان
  repairDays: number;
  structuralRisk: boolean; // احتمال آسیب به ساختار خودرو
  description: string;
  boxId?: string;
}

export interface VehicleInfo {
  plateNumber: {
    firstTwo: string;
    letter: string;
    threeDigits: string;
    provinceCode: string;
  };
  brand: string;
  model: string;
  year: string;
  color: string;
  vin: string;
  bodyType: 'سدان' | 'هاچ‌بک' | 'کراس‌اوور / شاسی‌بلند' | 'وانت' | 'کوپه';
}

export interface AnalysisResult {
  id: string;
  trackingCode: string;
  inspectionDate: string;
  inspectionTime: string;
  imageUrl: string;
  vehicle: VehicleInfo;
  detectedDamageTitle: string; // خلاصه نوع خسارت شناسایی‌شده
  overallSeverity: DamageSeverityLevel;
  severityScore: number; // 1 to 10
  aiConfidenceScore: number; // میزان اطمینان هوش مصنوعی (e.g. 96.8)
  estimatedRepairCost: number; // هزینه تخمینی تعمیر
  costRangeMin: number;
  costRangeMax: number;
  estimatedDepreciationPercent: number; // درصد افت قیمت
  estimatedDepreciationCost: number; // مبلغ افت قیمت
  totalRepairDays: number;
  damagedParts: DamagedPart[];
  boxes: DamageBox[];
  costBreakdown: {
    partsTotal: number;
    pdrLabor: number;
    paintLabor: number;
    mechanicLabor: number;
    vatTax: number;
  };
  structuralIntegrity: {
    frontChassisSafe: boolean;
    rearChassisSafe: boolean;
    pillarsSafe: boolean;
    airbagDeployedRisk: boolean;
    notes: string;
  };
  aiModelName: string;
  inspectorStamp: string;
}

export interface PresetSample {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  imageUrl: string;
  vehicle: VehicleInfo;
  result: AnalysisResult;
}
