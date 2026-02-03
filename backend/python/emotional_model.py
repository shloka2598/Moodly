import warnings
warnings.filterwarnings("ignore")

\
from fer import FER
import cv2
import sys
import json

def map_emotion(raw):
    if raw == "happy":
        return "positive"
    if raw == "neutral":
        return "neutral"
    return "negative"

def analyze_image(image_path):
    detector = FER(mtcnn=True)

    img = cv2.imread(image_path)
    result = detector.detect_emotions(img)

    if not result:
        return {
            "raw_emotion": "neutral",
            "category": "neutral",
            "confidence": 0.0
        }

    emotions = result[0]["emotions"]
    dominant = max(emotions, key=emotions.get)
    confidence = emotions[dominant]

    return {
        "raw_emotion": dominant,
        "category": map_emotion(dominant),
        "confidence": round(confidence, 2)
    }

if __name__ == "__main__":
    image_path = sys.argv[1]
    print(json.dumps(analyze_image(image_path)))
