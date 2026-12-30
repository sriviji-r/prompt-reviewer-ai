# Prompt Reviewer AI

A full-stack application that evaluates user prompts using a trained Python Machine Learning classifier (TF-IDF + Logistic Regression), checks 6 prompt engineering criteria, generates actionable suggestions, and rewrites prompts with relevant few-shot examples.

## Tech Stack
- **Frontend:** React.js (Vite), HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **ML Model:** Python, Scikit-learn, Pandas, NumPy, Joblib

## Setup & Run (Windows PowerShell)

### 1. Train the ML Model
```powershell
cd ml-model
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python train.py