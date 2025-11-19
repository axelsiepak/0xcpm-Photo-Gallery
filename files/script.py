import cv2
import numpy as np
import mediapipe as mp

# Load image and get dimensions
image_path = '24.jpg'
image = cv2.imread(image_path)
height, width = image.shape[:2]

# Create blank black canvas
blank_image = np.zeros((height, width, 3), dtype=np.uint8)

# Initialize MediaPipe FaceMesh
mp_face_mesh = mp.solutions.face_mesh
face_mesh = mp_face_mesh.FaceMesh(static_image_mode=True, max_num_faces=1)

# Process image
image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
results = face_mesh.process(image_rgb)

# Use MediaPipe's full tesselation connections
full_connections = mp_face_mesh.FACEMESH_TESSELATION

# Select a meaningful subset of 224 landmark indices
selected_indices = list(range(0, 448, 2))[:224]
selected_set = set(selected_indices)

# Filter connections to only include those between selected points
filtered_connections = [
    (start, end) for start, end in full_connections
    if start in selected_set and end in selected_set
]

# Draw mesh on black canvas
if results.multi_face_landmarks:
    for face_landmarks in results.multi_face_landmarks:
        for idx in selected_indices:
            x = int(face_landmarks.landmark[idx].x * width)
            y = int(face_landmarks.landmark[idx].y * height)
            cv2.circle(blank_image, (x, y), 1, (0, 255, 0), -1)

        for start_idx, end_idx in filtered_connections:
            x1 = int(face_landmarks.landmark[start_idx].x * width)
            y1 = int(face_landmarks.landmark[start_idx].y * height)
            x2 = int(face_landmarks.landmark[end_idx].x * width)
            y2 = int(face_landmarks.landmark[end_idx].y * height)
            cv2.line(blank_image, (x1, y1), (x2, y2), (255, 0, 0), 1)

# Save to file
cv2.imwrite('facemesh_black.png', blank_image)
