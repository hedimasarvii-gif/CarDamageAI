
import React, { useMemo, useState } from 'react';
import {
  Calculator,
  Wrench,
  Paintbrush,
  RotateCcw,
  Info,
  Plus,
  Minus,
} from 'lucide-react';

interface Detection {
  class_id: number;
  class_name: string;
  confidence: number;
  bbox: number[];
}

interface LiveRepairEstimateProps {
  detections: Detection[];
}

interface RepairPrice {
  title: string;
  partCost: number;
  laborCost: number;
}

const INITIAL_PRICES: Record<string, RepairPrice> = {
  dent: {
    title: 'فرورفتگی',
    partCost: 0,
    laborCost: 2500000,
  },
  scratch: {
    title: 'خط و خش',
    partCost: 0,
    laborCost: 1800000,
  },
  crack: {
    title: 'ترک',
    partCost: 0,
    laborCost: 2200000,
  },
  'glass shatter': {
    title: 'شکستگی شیشه',
    partCost: 4500000,
    laborCost: 800000,
  },
  'lamp broken': {
    title: 'شکستگی چراغ',
    partCost: 6500000,
    laborCost: 700000,
  },
  'tire flat': {
    title: 'پنچری لاستیک',
    partCost: 0,
    laborCost: 500000,
  },
};

const formatPrice = (value: number) =>
  new Intl.NumberFormat('fa-IR').format(value) + ' تومان';

export const LiveRepairEstimate: React.FC<LiveRepairEstimateProps> = ({
  detections,
}) => {
  const [prices, setPrices] = useState(INITIAL_PRICES);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const groupedDetections = useMemo(() => {
    return detections.reduce<Record<string, number>>((result, item) => {
      result[item.class_name] = (result[item.class_name] || 0) + 1;
      return result;
    }, {});
  }, [detections]);

  const total = Object.entries(groupedDetections).reduce(
    (sum, [key, count]) => {
      const price = prices[key];
      if (!price) return sum;

      const quantity = quantities[key] ?? count;

      return sum + quantity * (price.partCost + price.laborCost);
    },
    0
  );

  const updatePrice = (
    key: string,
    field: keyof RepairPrice,
    value: string
  ) => {
    const numericValue = Math.max(0, Number(value) || 0);

    setPrices((previous) => ({
      ...previous,
      [key]: {
        ...previous[key],
        [field]: numericValue,
      },
    }));
  };

  const updateQuantity = (key: string, value: number) => {
    setQuantities((previous) => ({
      ...previous,
      [key]: Math.max(0, value),
    }));
  };

  const resetPrices = () => {
    setPrices(INITIAL_PRICES);
    setQuantities({});
  };

  if (detections.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 text-center">
        <Info className="mx-auto mb-3 h-8 w-8 text-slate-500" />
        <p className="font-bold text-white">
          خسارتی برای برآورد هزینه شناسایی نشد.
        </p>
      </div>
    );
  }

  return (
    <section
      dir="rtl"
      className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-5 md:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-cyan-500/10 p-3">
            <Calculator className="h-6 w-6 text-cyan-400" />
          </div>

          <div>
            <h3 className="text-xl font-black text-white">
              برآورد هزینه تعمیرات
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              محاسبه اولیه بر اساس خسارت‌های شناسایی‌شده توسط هوش مصنوعی
            </p>
          </div>
        </div>

        <button
          onClick={resetPrices}
          className="flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-500 hover:text-cyan-300"
        >
          <RotateCcw size={14} />
          بازنشانی قیمت‌ها
        </button>
      </div>

      <div className="space-y-4">
        {Object.entries(groupedDetections).map(([key, count]) => {
          const price = prices[key];

          if (!price) return null;

          const quantity = quantities[key] ?? count;

          return (
            <div
              key={key}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-bold text-white">{price.title}</h4>
                  <p className="mt-1 text-xs text-slate-400">
                    تعداد شناسایی‌شده: {count}
                  </p>
                </div>

                <span className="rounded-lg bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-300">
                  {quantity} مورد در محاسبه
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="flex items-center gap-2 text-xs text-slate-400">
                    <Wrench size={14} />
                    هزینه قطعه (تومان)
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={price.partCost}
                    onChange={(event) =>
                      updatePrice(key, 'partCost', event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500"
                  />
                </label>

                <label className="space-y-2">
                  <span className="flex items-center gap-2 text-xs text-slate-400">
                    <Paintbrush size={14} />
                    اجرت تعمیر (تومان)
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={price.laborCost}
                    onChange={(event) =>
                      updatePrice(key, 'laborCost', event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-3 text-sm text-white outline-none focus:border-cyan-500"
                  />
                </label>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
                <span className="text-xs text-slate-400">
                  تعداد قابل محاسبه
                </span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(key, quantity - 1)}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:text-white"
                  >
                    <Minus size={14} />
                  </button>

                  <span className="min-w-6 text-center font-bold text-white">
                    {quantity}
                  </span>

                  <button
                    onClick={() => updateQuantity(key, quantity + 1)}
                    className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:text-white"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <p className="mt-3 text-left text-sm font-bold text-cyan-400">
                {formatPrice(
                  quantity * (price.partCost + price.laborCost)
                )}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/30 p-5">
        <p className="text-sm text-slate-300">
          مجموع تخمینی هزینه تعمیرات
        </p>

        <p className="mt-2 text-2xl font-black text-cyan-300">
          {formatPrice(total)}
        </p>

        <p className="mt-3 text-xs leading-6 text-slate-400">
          این مبلغ برآورد اولیه و قابل ویرایش است. قیمت قطعی به بررسی
          حضوری، نوع خودرو، شدت واقعی خسارت و نظر کارشناس بستگی دارد.
          تشخیص مدل به‌تنهایی شدت خسارت یا نیاز قطعی به تعویض قطعه را
          مشخص نمی‌کند.
        </p>
      </div>
    </section>
  );
};
