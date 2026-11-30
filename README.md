# CarDamageAI
### AI-Based Vehicle Damage Detection and Repair Cost Estimation

سامانه هوشمند تشخیص خسارت خودرو با استفاده از بینایی ماشین و مدل YOLO.

## معرفی پروژه
CarDamageAI یک سامانه مبتنی بر هوش مصنوعی است که با دریافت تصویر خودرو، آسیب‌های قابل مشاهده را شناسایی کرده و یک برآورد اولیه از هزینه تعمیر ارائه می‌دهد.

## قابلیت‌ها
- دریافت و آپلود تصویر خودرو
- تشخیص آسیب با مدل آموزش‌دیده YOLO
- شناسایی ۶ نوع آسیب:
  - Dent
  - Scratch
  - Crack
  - Glass Shatter
  - Lamp Broken
  - Tire Flat
- نمایش نواحی آسیب‌دیده روی تصویر
- نمایش میزان اطمینان مدل
- تخمین اولیه و قابل ویرایش هزینه تعمیر
- رابط کاربری فارسی و راست‌چین

## فناوری‌های استفاده‌شده
**Backend:** Python, FastAPI, YOLO, OpenCV

**Frontend:** React, TypeScript, Vite, Tailwind CSS

## اجرای پروژه

### 1. اجرای Backend

نصب وابستگی‌ها:

```bash
pip install fastapi "uvicorn[standard]" ultralytics opencv-python-headless numpy python-multipart
```

اجرای سرور:

```bash
uvicorn api:app --reload --host 127.0.0.1 --port 8000
```

### 2. اجرای Frontend

ورود به پوشه frontend:

```bash
cd frontend
```

نصب وابستگی‌ها:

```bash
npm install
```

اجرای رابط کاربری:

```bash
npm run dev
```

سپس آدرس زیر را در مرورگر باز کنید:

http://localhost:5173

## مدل هوش مصنوعی
مدل آموزش‌دیده YOLO در مسیر زیر قرار دارد:

`runs/detect/runs/detect/car_damage_detection-2/weights/best.pt`

## نکته مهم
درصد نمایش‌داده‌شده توسط مدل نشان‌دهنده میزان اطمینان تشخیص است، نه شدت خسارت. هزینه تعمیر نیز تخمینی اولیه است و برای تعیین هزینه قطعی به بررسی کارشناس نیاز دارد.

## توسعه‌دهنده
Hediyeh

GitHub: https://github.com/hedimasarvii-gif/CarDamageAI
