const QUICK_FIX_CHIPS = [
  { label: "+ Add Role", text: "Act as an expert mentor. " },
  { label: "+ Add Audience", text: " Explain for a college beginner." },
  { label: "+ Word Limit", text: " Keep the response under 200 words." },
  { label: "+ Bullet Points", text: " Format the output as concise bullet points." },
  { label: "+ Table Format", text: " Present the key points in a Markdown table." },
  { label: "+ Add Example", text: " Include one simple real-world example." }
];

export default function PromptInput({ prompt, setPrompt, onAnalyze, onClear, isLoading }) {
  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      onAnalyze();
    }
  };

  const handleChipClick = (chipText) => {
    if (prompt.toLowerCase().includes(chipText.trim().toLowerCase())) return;
    if (chipText.startsWith("Act as")) {
      setPrompt(`${chipText}${prompt}`);
    } else {
      setPrompt(`${prompt.trimEnd()}${prompt.trim() ? " " : ""}${chipText.trim()}`);
    }
  };

  return (
    <section className="card">
      <label htmlFor="prompt-textarea" className="section-title">
        Enter Your Prompt
      </label>
      <textarea
        id="prompt-textarea"
        rows={6}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., Explain artificial intelligence"
        disabled={isLoading}
      />

      <div className="quick-fix-row">
        <span className="quick-fix-label">Quick-Fix Chips:</span>
        <div className="chips-container">
          {QUICK_FIX_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              className="chip-btn"
              onClick={() => handleChipClick(chip.text)}
              disabled={isLoading}
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      <div className="button-row">
        <button className="btn btn-primary" onClick={onAnalyze} disabled={isLoading}>
          {isLoading ? "Analyzing..." : "Analyze Prompt"}
        </button>
        <button className="btn btn-secondary" onClick={onClear} disabled={isLoading && !prompt}>
          Clear
        </button>
      </div>
    </section>
  );
}