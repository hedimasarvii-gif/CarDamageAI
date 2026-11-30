// Utilities for Persian numbers, currency, and date formatting

export function toPersianDigits(num: number | string | undefined | null): string {
  if (num === undefined || num === null) return '';
  const str = String(num);
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/[0-9]/g, (w) => persianDigits[+w]);
}

export function formatToman(amount: number): string {
  const formatted = amount.toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatPercent(value: number): string {
  return `${toPersianDigits(value.toFixed(1))}%`;
}

export function getPersianDate(): string {
  // Current Jalali date approximation
  const now = new Date();
  // Using Intl with Persian locale
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(now);
  } catch {
    return '۱۵ اسفند ۱۴۰۴';
  }
}

export function getPersianTime(): string {
  const now = new Date();
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(now);
  } catch {
    return '۱۴:۳۰';
  }
}
