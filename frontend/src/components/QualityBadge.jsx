export default function QualityBadge({ quality, score, domain, probabilities }) {
  const normalized = (quality || "Medium").toLowerCase();
  const probOrder = ["Good", "Medium", "Poor"];

  return (
    <div className="quality-section">
      <div className="quality-header">
        <div>
          <div className="badge-row">
            <span className={`badge badge-${normalized}`}>
              <span className="badge-dot" />
              {quality} Quality
            </span>
            {domain && <span className="domain-badge">{domain}</span>}
          </div>
          <p className="muted mt-xs">ML Classification Result (TF-IDF + Logistic Regression)</p>
        </div>
        <div className="score-box">
          <span className={`score-value score-${normalized}`}>{score}</span>
          <span className="score-label">/ 100</span>
        </div>
      </div>

      <div
        className="score-track"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`score-fill fill-${normalized}`}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>

      {probabilities && (
        <div className="confidence-box">
          <h3 className="confidence-title">Model Confidence Breakdown</h3>
          <div className="confidence-bars">
            {probOrder.map((label) => {
              const pct = Math.round((probabilities[label] || 0) * 100);
              const cls = label.toLowerCase();
              return (
                <div key={label} className="confidence-row">
                  <span className="confidence-label">{label}</span>
                  <div className="confidence-track">
                    <div
                      className={`confidence-fill fill-${cls}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="confidence-pct">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}