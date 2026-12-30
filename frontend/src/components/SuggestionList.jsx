export default function SuggestionList({ suggestions, missingRequirements, clarificationQuestions }) {
  return (
    <div className="card">
      <h2 className="section-title">Improvement Suggestions</h2>
      {suggestions.length === 0 ? (
        <p className="muted">Great job! Your prompt covers all essential quality criteria.</p>
      ) : (
        <ul className="suggestion-list">
          {suggestions.map((item, idx) => (
            <li key={idx} className="suggestion-item">
              <p><strong>What:</strong> {item.what}</p>
              <p><strong>Why:</strong> {item.why}</p>
              <p><strong>Where:</strong> {item.where}</p>
            </li>
          ))}
        </ul>
      )}

      {missingRequirements.length > 0 && (
        <div className="sub-section">
          <h3>Missing Requirements</h3>
          <ul className="simple-list">
            {missingRequirements.map((req, idx) => (
              <li key={idx}>{req}</li>
            ))}
          </ul>
        </div>
      )}

      {clarificationQuestions.length > 0 && (
        <div className="sub-section">
          <h3>Clarification Questions</h3>
          <ul className="simple-list">
            {clarificationQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}