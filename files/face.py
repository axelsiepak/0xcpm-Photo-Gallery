import cv2
import mediapipe as mp
import numpy as np

# Initialize MediaPipe FaceMesh with iris refinement
mp_face_mesh = mp.solutions.face_mesh

# Input / output paths
input_path = "99.jpg"
output_path = "iris_points_black.jpg"

# Load the image
image = cv2.imread(input_path)
rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

# Run FaceMesh with iris enabled
with mp_face_mesh.FaceMesh(
    static_image_mode=True,
    max_num_faces=1,
    refine_landmarks=True,  # THIS enables iris tracking
    min_detection_confidence=0.5
) as face_mesh:
    results = face_mesh.process(rgb_image)

# Create a black background
h, w, _ = image.shape
black_bg = np.zeros((h, w, 3), dtype=np.uint8)

if results.multi_face_landmarks:
    face = results.multi_face_landmarks[0]

    # Iris landmark indices
    left_iris_idx = [468, 469, 470, 471, 472]
    right_iris_idx = [473, 474, 475, 476, 477]

    iris_indices = left_iris_idx + right_iris_idx

    # Draw iris points only
    for idx in iris_indices:
        lm = face.landmark[idx]
        x, y = int(lm.x * w), int(lm.y * h)
        cv2.circle(black_bg, (x, y), 3, (255, 255, 255), -1)  # strong white dot

# Save result
cv2.imwrite(output_path, black_bg)
print(f"Saved {output_path}")

