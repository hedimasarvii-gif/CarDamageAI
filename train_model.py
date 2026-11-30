from ultralytics import YOLO

print("Loading previous checkpoint...")

model = YOLO(
    r"runs/detect/runs/detect/car_damage_detection-2/weights/last.pt"
)

print("Resuming previous training...")

results = model.train(resume=True)

print("Training completed!")
