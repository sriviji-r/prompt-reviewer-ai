import QualityBadge from "./QualityBadge";
import SuggestionList from "./SuggestionList";
import EnhancedPrompt from "./EnhancedPrompt";

const CRITERIA_LABELS = {
  clarity: "Clarity",
  context: "Context",
  specificity: "Specificity",
  constraints: "Constraints",
  expectedOutputFormat: "Expected Output Format",
  examples: "Examples"
};

export default function ReviewResult({ result, originalPrompt }) {
  const statusClass = (status) => {
    if (status === "Strong") return "status-strong";
    if (status === "Needs Improvement") return "status-medium";
    return "status-missing";
  };

  return (
    <section className="results-grid">
      <div className="card">
        <QualityBadge
          quality={result.quality}
          score={result.score}
          domain={result.domain}
          probabilities={result.probabilities}
        />
        <h2 className="section-title criteria-heading">6-Criteria Evaluation</h2>
        <div className="criteria-grid">
          {Object.entries(result.analysis).map(([key, value]) => (
            <div key={key} className="criteria-card">
              <div className="criteria-top">
                <strong>{CRITERIA_LABELS[key] || key}</strong>
                <span className={`status-pill ${statusClass(value.status)}`}>
                  {value.status}
                </span>
              </div>
              <p className="muted">{value.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <SuggestionList
        suggestions={result.suggestions}
        missingRequirements={result.missingRequirements}
        clarificationQuestions={result.clarificationQuestions}
      />

      <EnhancedPrompt
        originalPrompt={originalPrompt}
        enhancedPrompt={result.enhancedPrompt}
      />
    </section>
  );
}