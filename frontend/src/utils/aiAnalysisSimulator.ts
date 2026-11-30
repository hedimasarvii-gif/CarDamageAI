import { AnalysisResult, VehicleInfo, DamagedPart, DamageBox } from '../types/damage';
import { getPersianDate, getPersianTime } from './persianNumbers';

export interface UploadMetadata {
  brand?: string;
  model?: string;
  bodyType?: 'سدان' | 'هاچ‌بک' | 'کراس‌اوور / شاسی‌بلند' | 'وانت' | 'کوپه';
  impactZone?: 'جلو خودرو' | 'عقب خودرو' | 'پهلوی راست' | 'پهلوی چپ' | 'سقف و شیشه‌ها';
  plateFirstTwo?: string;
  plateLetter?: string;
  plateThreeDigits?: string;
  plateProvince?: string;
}

export function simulateDamageAnalysis(
  imageUrl: string,
  meta?: UploadMetadata
): AnalysisResult {
  const trackingNumber = Math.floor(100000 + Math.random() * 900000);
  const repNumber = Math.floor(1000 + Math.random() * 9000);

  const brand = meta?.brand || 'ایران خودرو';
  const model = meta?.model || 'دنا پلاس توربو اتوماتیک';
  const bodyType = meta?.bodyType || 'سدان';
  const impactZone = meta?.impactZone || 'جلو خودرو';

  let damagedParts: DamagedPart[] = [];
  let boxes: DamageBox[] = [];
  let detectedDamageTitle = '';
  let overallSeverity: 'خفیف' | 'متوسط' | 'شدید' | 'بحرانی' = 'متوسط';
  let severityScore = 6.4;
  let minCost = 28000000;
  let maxCost = 37000000;
  let days = 4;
  let depPercent = 4.0;
  let depCost = 35000000;

  if (impactZone === 'عقب خودرو') {
    detectedDamageTitle = 'شکستگی سپر عقب، خردشدگی چراغ خطر راست و آسیب سنسور دنده عقب';
    overallSeverity = 'متوسط';
    severityScore = 5.8;
    minCost = 19500000;
    maxCost = 26000000;
    days = 3;
    depPercent = 3.2;
    depCost = 25000000;

    boxes = [
      {
        id: 'box-rear-bumper',
        label: 'سپر عقب',
        damageType: 'ترک پوسته و شکستگی خار نگهدارنده',
        severity: 'متوسط',
        confidence: 97.2,
        top: 45,
        left: 20,
        width: 62,
        height: 38,
        color: '#f97316',
      },
      {
        id: 'box-rear-light',
        label: 'چراغ خطر عقب',
        damageType: 'خردشدگی طلق قرمز',
        severity: 'شدید',
        confidence: 98.4,
        top: 25,
        left: 65,
        width: 25,
        height: 25,
        color: '#ef4444',
      },
    ];

    damagedParts = [
      {
        id: 'p-r-1',
        name: 'پوسته سپر عقب و دیفیوزر',
        category: 'بدنه بیرونی',
        damageType: 'شکستگی طولی پلیمر همراه با لایه‌برداری رنگ',
        severity: 'متوسط',
        confidence: 97.2,
        action: 'تعویض قطعه',
        estimatedPartCost: 8200000,
        estimatedLaborCost: 2400000,
        repairDays: 2,
        structuralRisk: false,
        description: 'پوسته پلیمری دچار ترک غیرقابل جوشکاری شده و تعویض با قطعه رنگ‌شده فابریک پیشنهاد می‌شود.',
        boxId: 'box-rear-bumper',
      },
      {
        id: 'p-r-2',
        name: 'مجموعه چراغ خطر عقب سمت شاگرد',
        category: 'سیستم روشنایی',
        damageType: 'خردشدگی کامل کریستال بیرونی و شکستگی سوکت',
        severity: 'شدید',
        confidence: 98.4,
        action: 'تعویض قطعه',
        estimatedPartCost: 5500000,
        estimatedLaborCost: 800000,
        repairDays: 1,
        structuralRisk: false,
        description: 'قطعه کاملاً از مدار خارج شده و خطر نفوذ آب به سیم‌کشی صندوق وجود دارد.',
        boxId: 'box-rear-light',
      },
      {
        id: 'p-r-3',
        name: 'سنسورهای دنده‌عقب التراسونیک (۲ عدد)',
        category: 'تزئینات و آینه‌ها',
        damageType: 'کنده شدن براکت و قطع فلت ارتباطی',
        severity: 'خفیف',
        confidence: 93.8,
        action: 'ترمیم و جوش پلاستیک',
        estimatedPartCost: 2600000,
        estimatedLaborCost: 900000,
        repairDays: 1,
        structuralRisk: false,
        description: 'سنسورها نیازمند نصب پایه جدید و دیاگ عیب‌یابی سامانه پارک هستند.',
      },
      {
        id: 'p-r-4',
        name: 'کف صندوق عقب و سینی جا زاپاسی',
        category: 'شاسی و ساختار',
        damageType: 'فشار بسیار جزئی بدون چروک ورق',
        severity: 'خفیف',
        confidence: 91.0,
        action: 'صافکاری پی‌دی‌آر (PDR)',
        estimatedPartCost: 0,
        estimatedLaborCost: 2000000,
        repairDays: 1,
        structuralRisk: false,
        description: 'سینی جا زاپاسی سالم بوده و با بادگیری و مکش به حالت اولیه برمی‌گردد.',
      },
    ];
  } else if (impactZone === 'پهلوی راست' || impactZone === 'پهلوی چپ') {
    detectedDamageTitle = 'مالیدگی عمیق درب شاگرد، فرورفتگی کلاف میانی و خراش رکاب جانبی';
    overallSeverity = 'متوسط';
    severityScore = 6.2;
    minCost = 26000000;
    maxCost = 34000000;
    days = 4;
    depPercent = 4.8;
    depCost = 42000000;

    boxes = [
      {
        id: 'box-door-side',
        label: 'درب جانبی',
        damageType: 'فرورفتگی با کشیدگی دوبل',
        severity: 'متوسط',
        confidence: 96.5,
        top: 25,
        left: 28,
        width: 48,
        height: 45,
        color: '#f97316',
      },
      {
        id: 'box-rocker-side',
        label: 'زه و رکاب پایینی',
        damageType: 'ساییدگی عمیق با ریزش آستر',
        severity: 'خفیف',
        confidence: 94.0,
        top: 70,
        left: 32,
        width: 40,
        height: 18,
        color: '#eab308',
      },
    ];

    damagedParts = [
      {
        id: 'p-s-1',
        name: 'پوسته خارجی درب جانبی',
        category: 'بدنه بیرونی',
        damageType: 'فرورفتگی با خط کشیدگی در امتداد زه محافظ',
        severity: 'متوسط',
        confidence: 96.5,
        action: 'صافکاری پی‌دی‌آر (PDR)',
        estimatedPartCost: 0,
        estimatedLaborCost: 9500000,
        repairDays: 2,
        structuralRisk: false,
        description: 'صافکاری تخصصی بدون رنگ PDR با متد میله‌های حرارتی و نیش‌گیری.',
        boxId: 'box-door-side',
      },
      {
        id: 'p-s-2',
        name: 'زه جانبی و آستر درب',
        category: 'تزئینات و آینه‌ها',
        damageType: 'خراش عمیق تا لایه فلز و شکستگی خارهای پلاستیکی',
        severity: 'خفیف',
        confidence: 94.0,
        action: 'تعویض قطعه',
        estimatedPartCost: 2800000,
        estimatedLaborCost: 1200000,
        repairDays: 1,
        structuralRisk: false,
        description: 'زه پلیمری شرکتی نو با چسب دوطرفه صنعتی نصب گردد.',
        boxId: 'box-rocker-side',
      },
      {
        id: 'p-s-3',
        name: 'رنگ‌آمیزی موضعی و لیسه‌گیری حرفه‌ای',
        category: 'بدنه بیرونی',
        damageType: 'خراشیدگی سطحی روی لبه رکاب',
        severity: 'خفیف',
        confidence: 92.5,
        action: 'پولیش و لیسه‌گیری',
        estimatedPartCost: 1500000,
        estimatedLaborCost: 4600000,
        repairDays: 1,
        structuralRisk: false,
        description: 'لیسه‌گیری با قلم میکروسکوپی و پولیش زبر و نهایی جهت محو شدن اثر خط.',
      },
      {
        id: 'p-s-4',
        name: 'کالیبراسیون و رگلاژ درب',
        category: 'شاسی و ساختار',
        damageType: 'افتادگی ۲ میلی‌متری لولای میانی',
        severity: 'خفیف',
        confidence: 95.1,
        action: 'صافکاری سنتی و شاسی‌کشی',
        estimatedPartCost: 0,
        estimatedLaborCost: 2000000,
        repairDays: 1,
        structuralRisk: false,
        description: 'رگلاژ قفل و لولا برای بسته‌شدن روان درب.',
      },
    ];
  } else {
    // Front impact
    detectedDamageTitle = 'شکستگی سپر جلو، دفرمگی لبه کاپوت موتور و آسیب براکت چراغ';
    overallSeverity = 'متوسط';
    severityScore = 6.9;
    minCost = 31000000;
    maxCost = 41000000;
    days = 4;
    depPercent = 4.5;
    depCost = 38000000;

    boxes = [
      {
        id: 'box-f-bumper',
        label: 'سپر جلو',
        damageType: 'پارگی پلیمر و دفرمگی شبکه',
        severity: 'شدید',
        confidence: 98.2,
        top: 42,
        left: 20,
        width: 60,
        height: 40,
        color: '#ef4444',
      },
      {
        id: 'box-f-hood',
        label: 'کاپوت موتور',
        damageType: 'فرورفتگی لبه پیشانی با کشیدگی دوبل',
        severity: 'متوسط',
        confidence: 95.7,
        top: 18,
        left: 30,
        width: 44,
        height: 28,
        color: '#f97316',
      },
      {
        id: 'box-f-light',
        label: 'چراغ جلو',
        damageType: 'ترک پایه‌های اتصال',
        severity: 'متوسط',
        confidence: 93.4,
        top: 26,
        left: 65,
        width: 26,
        height: 24,
        color: '#eab308',
      },
    ];

    damagedParts = [
      {
        id: 'p-f-1',
        name: 'پوسته کامل سپر جلو همراه با جلوپنجره کروم',
        category: 'بدنه بیرونی',
        damageType: 'شکستگی ضربدری پلیمر و کنده شدن خارها',
        severity: 'شدید',
        confidence: 98.2,
        action: 'تعویض قطعه',
        estimatedPartCost: 12500000,
        estimatedLaborCost: 3200000,
        repairDays: 2,
        structuralRisk: false,
        description: 'تعویض کامل مجموعه سپر با قطعه فابریک کارخانه و رنگ‌آمیزی کوره‌ای.',
        boxId: 'box-f-bumper',
      },
      {
        id: 'p-f-2',
        name: 'درب موتور (کاپوت)',
        category: 'بدنه بیرونی',
        damageType: 'چروک لبه دوبل جلو بدون ریزش رنگ',
        severity: 'متوسط',
        confidence: 95.7,
        action: 'صافکاری پی‌دی‌آر (PDR)',
        estimatedPartCost: 0,
        estimatedLaborCost: 6500000,
        repairDays: 2,
        structuralRisk: false,
        description: 'صافکاری PDR لبه کاپوت با چکش تفلونی و نورسنج خطی بدون نیاز به بتونه و نقاشی.',
        boxId: 'box-f-hood',
      },
      {
        id: 'p-f-3',
        name: 'چراغ جلو کریستالی چپ',
        category: 'سیستم روشنایی',
        damageType: 'شکستگی دو پایه اتصال به سینی فن',
        severity: 'متوسط',
        confidence: 93.4,
        action: 'ترمیم و جوش پلاستیک',
        estimatedPartCost: 1800000,
        estimatedLaborCost: 1400000,
        repairDays: 1,
        structuralRisk: false,
        description: 'جوش پلاستیک تخصصی آرگون پایه‌های چراغ و تنظیم زاویه نور در دستگاه تست نورسنجی.',
        boxId: 'box-f-light',
      },
      {
        id: 'p-f-4',
        name: 'سینی فن و هدایت‌کننده هوای رادیاتور',
        category: 'شاسی و ساختار',
        damageType: 'پیچیدگی پلیمری لبه تحتانی',
        severity: 'خفیف',
        confidence: 94.0,
        action: 'تعویض قطعه',
        estimatedPartCost: 3800000,
        estimatedLaborCost: 1600000,
        repairDays: 1,
        structuralRisk: false,
        description: 'سینی فن جلو تعویض شود تا فن رادیاتور در دور تند دچار لرزش و صدای ناهنجار نشود.',
      },
      {
        id: 'p-f-5',
        name: 'رنگ‌آمیزی کوره‌ای سپر جدید',
        category: 'بدنه بیرونی',
        damageType: 'اعمال پرایمر پلاستیک و کیلر ضدخش',
        severity: 'متوسط',
        confidence: 96.0,
        action: 'رنگ‌آمیزی کوره‌ای',
        estimatedPartCost: 2000000,
        estimatedLaborCost: 3000000,
        repairDays: 1,
        structuralRisk: false,
        description: 'کد رنگ شرکتی مطابق با پلاک اطلاعات رنگ خودرو.',
      },
    ];
  }

  const partsTotal = damagedParts.reduce((acc, p) => acc + p.estimatedPartCost, 0);
  const laborTotal = damagedParts.reduce((acc, p) => acc + p.estimatedLaborCost, 0);

  const vehicleInfo: VehicleInfo = {
    plateNumber: {
      firstTwo: meta?.plateFirstTwo || '۲۴',
      letter: meta?.plateLetter || 'ب',
      threeDigits: meta?.plateThreeDigits || '۵۶۸',
      provinceCode: meta?.plateProvince || ' ایران ۷۷',
    },
    brand,
    model,
    year: '۱۴۰۲',
    color: 'سفید متالیک',
    vin: `IRN${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    bodyType,
  };

  return {
    id: `REP-1404-${repNumber}`,
    trackingCode: `CD-AI-${trackingNumber}`,
    inspectionDate: getPersianDate(),
    inspectionTime: getPersianTime(),
    imageUrl,
    vehicle: vehicleInfo,
    detectedDamageTitle,
    overallSeverity,
    severityScore,
    aiConfidenceScore: 97.2,
    estimatedRepairCost: partsTotal + laborTotal,
    costRangeMin: minCost,
    costRangeMax: maxCost,
    estimatedDepreciationPercent: depPercent,
    estimatedDepreciationCost: depCost,
    totalRepairDays: days,
    boxes,
    damagedParts,
    costBreakdown: {
      partsTotal,
      pdrLabor: Math.floor(laborTotal * 0.45),
      paintLabor: Math.floor(laborTotal * 0.3),
      mechanicLabor: Math.floor(laborTotal * 0.25),
      vatTax: 0,
    },
    structuralIntegrity: {
      frontChassisSafe: true,
      rearChassisSafe: true,
      pillarsSafe: true,
      airbagDeployedRisk: false,
      notes: 'شاسی‌ها و اسکلت اصلی خودرو سالم گزارش شده است. زاویه چرخ‌ها و سیستم تعلیق بدون انحراف هستند.',
    },
    aiModelName: 'DeepVision-AutoIR v4.2 (YOLOv11-ResNet)',
    inspectorStamp: 'تاییدیه الگوریتم بینایی ماشین و شبکه کارشناسان خودرویی کشور',
  };
}
