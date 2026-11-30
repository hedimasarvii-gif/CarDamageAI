import streamlit as st
import cv2
import numpy as np
from PIL import Image
from pathlib import Path
from ultralytics import YOLO

# -----------------------------
# 1. تنظیمات صفحه
# -----------------------------

st.set_page_config(
    page_title="CarDamage AI",
    page_icon="🚗",
    layout="wide"
)

# -----------------------------
# 2. عنوان برنامه
# -----------------------------

st.title("🚗 CarDamage AI")
st.subheader("سامانه هوشمند تشخیص خسارت خودرو")

st.write(
    "با استفاده از هوش مصنوعی، تصویر خودروی آسیب‌دیده "
    "را بررسی و خسارت‌های آن را شناسایی کنید."
)

st.divider()

# -----------------------------
# 3. دریافت تصویر خودرو
# -----------------------------

st.header("📷 بارگذاری تصویر خودرو")

uploaded_file = st.file_uploader(
    "تصویر خودروی تصادفی را انتخاب کنید",
    type=["jpg", "jpeg", "png"]
)

# -----------------------------
# 4. نمایش تصویر
# -----------------------------

if uploaded_file is not None:

    image = Image.open(uploaded_file).convert("RGB")

    st.image(
        image,
        caption="تصویر خودروی انتخاب‌شده",
        use_container_width=True
    )

    st.success("تصویر با موفقیت دریافت شد.")

    # -----------------------------
    # 5. تنظیمات تشخیص
    # -----------------------------

    st.header("⚙️ تنظیمات تشخیص")

    confidence = st.slider(
        "میزان اطمینان مدل",
        min_value=0.1,
        max_value=1.0,
        value=0.5,
        step=0.05
    )

    # -----------------------------
    # 6. اجرای مدل YOLO
    # -----------------------------

    if st.button("🔍 بررسی خسارت خودرو"):

        model_path = Path("models/best.pt")

        if not model_path.exists():

            st.warning(
                "مدل اختصاصی تشخیص خسارت هنوز آماده نیست. "
                "ابتدا باید مدل YOLO را با تصاویر خسارت خودرو آموزش دهیم."
            )

        else:

            try:
                with st.spinner("در حال بررسی تصویر..."):

                    model = YOLO(str(model_path))

                    image_array = np.array(image)

                    results = model.predict(
                        source=image_array,
                        conf=confidence,
                        verbose=False
                    )

                    result = results[0]

                    annotated_image = result.plot()

                    annotated_image = cv2.cvtColor(
                        annotated_image,
                        cv2.COLOR_BGR2RGB
                    )

                st.success("بررسی تصویر انجام شد.")

                st.header("📊 نتیجه تشخیص")

                st.image(
                    annotated_image,
                    caption="تصویر پردازش‌شده",
                    use_container_width=True
                )

                detections = result.boxes

                if detections is not None and len(detections) > 0:

                    for detection in detections:

                        class_id = int(detection.cls.item())
                        score = float(detection.conf.item())

                        class_name = result.names[class_id]

                        st.write(
                            f"نوع خسارت: {class_name}"
                        )

                        st.write(
                            f"میزان اطمینان: {score:.2%}"
                        )

                else:

                    st.info(
                        "مدل هیچ خسارتی با آستانه اطمینان انتخاب‌شده پیدا نکرد."
                    )

            except Exception as error:

                st.error(f"خطا در پردازش تصویر: {error}")

else:

    st.info(
        "برای شروع، تصویر خودروی موردنظر را بارگذاری کنید."
    )

# -----------------------------
# 7. بخش اطلاعات پروژه
# -----------------------------

st.divider()

st.caption(
    "CarDamage AI | Intelligent Vehicle Damage Assessment"
)

st.caption(
    "نسخه اولیه پروژه - در حال توسعه"
)