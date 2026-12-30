import { useState } from "react";
import PromptInput from "./components/PromptInput";
import ReviewResult from "./components/ReviewResult";
import Loading from "./components/Loading";
import { analyzePromptApi } from "./services/api";
import "./App.css";

const SAMPLE_PROMPTS = [
  {
    label: "Poor",
    text: "explain java"
  },
  {
    label: "Medium",
    text: "Write a Python script to sort a list of numbers for my assignment"
  },
  {
    label: "Good",
    text: "Act as a senior software engineer. Explain how RESTful APIs work to a second-year CS student using a restaurant analogy. Keep it under 200 words, use bullet points for GET, POST, PUT, and DELETE, and include one JSON example."
  }
];

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    setError("");
    if (!prompt.trim()) {
      setError("Please enter a prompt before clicking Analyze.");
      return;
    }

    setIsLoading(true);
    setResult(null);
    try {
      const data = await analyzePromptApi(prompt);
      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to connect to the backend server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setPrompt("");
    setResult(null);
    setError("");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Prompt Reviewer AI</h1>
        <p className="tagline">
          Evaluate, refine, and optimize your prompts using Machine Learning.
        </p>
      </header>

      <main className="main-content">
        <PromptInput
          prompt={prompt}
          setPrompt={setPrompt}
          onAnalyze={handleAnalyze}
          onClear={handleClear}
          isLoading={isLoading}
        />

        {error && <div className="error-banner">{error}</div>}
        {isLoading && <Loading />}
        {result && !isLoading && <ReviewResult result={result} originalPrompt={prompt} />}

        {/* Shown when no result is displayed yet */}
        {!result && !isLoading && (
          <section className="info-section">
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">1</div>
                <h3>ML Classification</h3>
                <p>
                  Scores your prompt as <strong>Good</strong>, <strong>Medium</strong>, or{" "}
                  <strong>Poor</strong> using a trained TF-IDF & Logistic Regression model.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">2</div>
                <h3>6-Criteria Audit</h3>
                <p>
                  Checks Clarity, Context, Specificity, Constraints, Output Format, and Examples.
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">3</div>
                <h3>Auto-Enhancement</h3>
                <p>
                  Rewrites your prompt into a structured, ready-to-copy version with few-shot examples.
                </p>
              </div>
            </div>

            <div className="card samples-card">
              <h2 className="section-title">Try a Sample Prompt</h2>
              <p className="muted mb-sm">
                Click any example below to load it into the editor and test the reviewer:
              </p>
              <div className="samples-list">
                {SAMPLE_PROMPTS.map((sample) => (
                  <button
                    key={sample.label}
                    type="button"
                    className={`sample-btn sample-${sample.label.toLowerCase()}`}
                    onClick={() => setPrompt(sample.text)}
                  >
                    <span className="sample-tag">{sample.label}</span>
                    <span className="sample-text">{sample.text}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="tech-strip">
              <span>React.js</span>
              <span>•</span>
              <span>Node.js & Express</span>
              <span>•</span>
              <span>Python & Scikit-learn</span>
              <span>•</span>
              <span>TF-IDF + Logistic Regression</span>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}