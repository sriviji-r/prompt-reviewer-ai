import json
import os
import sys
import joblib

from preprocess import clean_text

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
VECTORIZER_PATH = os.path.join(BASE_DIR, "models", "tfidf_vectorizer.pkl")
MODEL_PATH = os.path.join(BASE_DIR, "models", "prompt_classifier.pkl")


def predict_prompt(prompt: str) -> dict:
    if not os.path.exists(VECTORIZER_PATH) or not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(
            "Model files not found. Please run train.py first."
        )

    vectorizer = joblib.load(VECTORIZER_PATH)
    classifier = joblib.load(MODEL_PATH)

    cleaned = clean_text(prompt)
    features = vectorizer.transform([cleaned])
    prediction = classifier.predict(features)[0]
    probabilities = classifier.predict_proba(features)[0]
    classes = list(classifier.classes_)

    prob_map = {cls: round(float(prob), 4) for cls, prob in zip(classes, probabilities)}

    # Derive a grounded 0-100 score from predicted class probabilities
    score = round(
        prob_map.get("Poor", 0) * 25
        + prob_map.get("Medium", 0) * 60
        + prob_map.get("Good", 0) * 92
    )

    return {
        "quality": prediction,
        "score": score,
        "probabilities": prob_map
    }


if __name__ == "__main__":
    try:
        # Read prompt from command-line argument or stdin
        if len(sys.argv) > 1:
            raw_prompt = sys.argv[1]
        else:
            raw_prompt = sys.stdin.read()

        if not raw_prompt or not raw_prompt.strip():
            print(json.dumps({"error": "Empty prompt received by ML script."}))
            sys.exit(1)

        result = predict_prompt(raw_prompt.strip())
        print(json.dumps(result))
    except Exception as exc:
        print(json.dumps({"error": str(exc)}))
        sys.exit(1)