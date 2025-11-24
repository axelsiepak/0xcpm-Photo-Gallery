import cv2
import mediapipe as mp
import numpy as np

# Initialize MediaPipe FaceMesh
mp_face_mesh = mp.solutions.face_mesh

# Load input image
input_path = "face.jpg"
output_path = "face_points_black.jpg"

image = cv2.imread(input_path)
rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

# Run FaceMesh
with mp_face_mesh.FaceMesh(
    static_image_mode=True,
    max_num_faces=1,
    refine_landmarks=True,
    min_detection_confidence=0.5
) as face_mesh:
    results = face_mesh.process(rgb_image)

# Create a black background same size as the image
h, w, _ = image.shape
black_bg = np.zeros((h, w, 3), dtype=np.uint8)

# Draw white points if face is detected
if results.multi_face_landmarks:
    for face_landmarks in results.multi_face_landmarks:
        for lm in face_landmarks.landmark:
            x, y = int(lm.x * w), int(lm.y * h)
            cv2.circle(black_bg, (x, y), 2, (255, 255, 255), -1)  # white, radius 2

# Save the new image
cv2.imwrite(output_path, black_bg)
print(f"Saved {output_path}")

