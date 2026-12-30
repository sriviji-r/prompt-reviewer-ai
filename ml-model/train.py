import os
import joblib
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, precision_recall_fscore_support
from sklearn.model_selection import train_test_split

from preprocess import clean_text

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, "dataset", "prompt_dataset.csv")
MODELS_DIR = os.path.join(BASE_DIR, "models")
VECTORIZER_PATH = os.path.join(MODELS_DIR, "tfidf_vectorizer.pkl")
MODEL_PATH = os.path.join(MODELS_DIR, "prompt_classifier.pkl")


def train():
    os.makedirs(MODELS_DIR, exist_ok=True)

    df = pd.read_csv(DATASET_PATH)
    df = df.dropna(subset=["prompt", "label"])
    df["cleaned_prompt"] = df["prompt"].apply(clean_text)

    X = df["cleaned_prompt"]
    y = df["label"]

    # Split BEFORE vectorizing to prevent data leakage
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # Fit TF-IDF only on training data
    vectorizer = TfidfVectorizer(
        ngram_range=(1, 2),
        max_features=3000,
        stop_words="english"
    )
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    # Train Logistic Regression model
    classifier = LogisticRegression(
        max_iter=1000,
        random_state=42,
        class_weight="balanced"
    )
    classifier.fit(X_train_vec, y_train)

    # Evaluate on unseen test split
    y_pred = classifier.predict(X_test_vec)
    accuracy = accuracy_score(y_test, y_pred)
    precision, recall, f1, _ = precision_recall_fscore_support(
        y_test, y_pred, average="weighted", zero_division=0
    )

    print("=== Model Evaluation (Unseen Test Set) ===")
    print(f"Accuracy : {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall   : {recall:.4f}")
    print(f"F1-Score : {f1:.4f}")
    print("\nDetailed Classification Report:")
    print(classification_report(y_test, y_pred, zero_division=0))

    # Save trained artifacts
    joblib.dump(vectorizer, VECTORIZER_PATH)
    joblib.dump(classifier, MODEL_PATH)
    print(f"Saved vectorizer to: {VECTORIZER_PATH}")
    print(f"Saved classifier to: {MODEL_PATH}")

    # Test with completely unseen sample prompts
    unseen_prompts = [
        "help",
        "Write a blog post about healthy habits",
        "Act as a fitness coach. Create a 7-day beginner home workout plan with no equipment. Format as a table with exercise name, sets, reps, and rest time. Keep total duration under 30 minutes per day."
    ]
    print("\n=== Unseen Prompt Predictions ===")
    for p in unseen_prompts:
        vec = vectorizer.transform([clean_text(p)])
        pred = classifier.predict(vec)[0]
        print(f"[{pred}] -> {p}")


if __name__ == "__main__":
    train()