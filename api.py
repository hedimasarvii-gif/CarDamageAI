
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
from pathlib import Path
import numpy as np
import cv2
import base64

app = FastAPI(title="CarDamageAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = (
    BASE_DIR / "runs" / "detect" / "runs" / "detect"
    / "car_damage_detection-2" / "weights" / "best.pt"
)

if not MODEL_PATH.exists():
    raise FileNotFoundError(f"Model not found: {MODEL_PATH}")

model = YOLO(str(MODEL_PATH))

print("CarDamageAI YOLO model loaded successfully!")


@app.get("/")
def home():
    return {
        "message": "CarDamageAI Backend is running!",
        "model_loaded": True
    }


@app.post("/analyze")
async def analyze_damage(file: UploadFile = File(...)):

    if file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(
            status_code=400,
            detail="Only JPG and PNG images are supported."
        )

    image_data = await file.read()

    if not image_data:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty."
        )

    image_array = np.frombuffer(image_data, dtype=np.uint8)
    image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    if image is None:
        raise HTTPException(
            status_code=400,
            detail="Could not decode the uploaded image."
        )

    results = model.predict(
        source=image,
        conf=0.25,
        imgsz=640,
        verbose=False
    )

    result = results[0]
    detections = []

    if result.boxes is not None:
        for box in result.boxes:
            class_id = int(box.cls[0].item())
            confidence = float(box.conf[0].item())

            detections.append({
                "class_id": class_id,
                "class_name": result.names[class_id],
                "confidence": round(confidence, 4),
                "bbox": [
                    round(value, 2)
                    for value in box.xyxy[0].cpu().tolist()
                ]
            })

    annotated_image = result.plot()
    success, encoded_image = cv2.imencode(".jpg", annotated_image)

    if not success:
        raise HTTPException(
            status_code=500,
            detail="Could not encode analyzed image."
        )

    image_base64 = base64.b64encode(
        encoded_image.tobytes()
    ).decode("utf-8")

    return {
        "success": True,
        "filename": file.filename,
        "total_detections": len(detections),
        "detections": detections,
        "annotated_image": f"data:image/jpeg;base64,{image_base64}",
        "message": "Image analyzed successfully by YOLO."
    }



