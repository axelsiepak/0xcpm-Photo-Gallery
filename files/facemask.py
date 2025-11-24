import cv2
import mediapipe as mp

# --- Set your image path here ---
image_path = "99.jpg"

# Load image
image = cv2.imread(image_path)
if image is None:
    raise FileNotFoundError(f"Cannot load image: {image_path}")

# Initialize Mediapipe face detection
mp_face = mp.solutions.face_detection
mp_drawing = mp.solutions.drawing_utils

with mp_face.FaceDetection(model_selection=1, min_detection_confidence=0.5) as face_detector:
    # Convert BGR to RGB
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    results = face_detector.process(image_rgb)

    if results.detections:
        for det in results.detections:
            bbox = det.location_data.relative_bounding_box
            h, w, _ = image.shape
            x, y, width, height = int(bbox.xmin * w), int(bbox.ymin * h), int(bbox.width * w), int(bbox.height * h)

            # Draw bounding box
            cv2.rectangle(image, (x, y), (x + width, y + height), (0, 255, 0), 2)
            cv2.putText(image, "Face", (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 2)
    else:
        print("No faces detected.")

# Show image
cv2.imshow("Face Detection", image)
cv2.waitKey(0)
cv2.destroyAllWindows()

# Optionally save output
cv2.imwrite("output.jpg", image)
print("Saved output.jpg with detections.")

