import cv2
import mediapipe as mp
import numpy as np

# Initialize MediaPipe pose
mp_drawing = mp.solutions.drawing_utils
mp_pose = mp.solutions.pose

def detect_body_landmarks(image):
    # Convert the image to RGB
    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    # Make detection
    with mp_pose.Pose(min_detection_confidence=0.5, min_tracking_confidence=0.5) as pose:
        results = pose.process(image_rgb)

    return results.pose_landmarks

# Read the input image file
image_file = "th.webp" # Change this to the path of your image file
image = cv2.imread(image_file)

# Detect body landmarks
pose_landmarks = detect_body_landmarks(image)

# Create a blank white image
height, width = 480, 640  # You can change the dimensions as needed
blank_image = np.ones((height, width, 3), dtype=np.uint8) * 255

# Draw landmarks on the blank image if landmarks were detected
if pose_landmarks:
    mp_drawing.draw_landmarks(blank_image, pose_landmarks, mp_pose.POSE_CONNECTIONS)

# Save the output image
cv2.imwrite('/home/corpse.png', blank_image)

# Display the output image (uncomment if needed)
# cv2.imshow('Body Landmarks', blank_image)
# cv2.waitKey(0)
# cv2.destroyAllWindows()
