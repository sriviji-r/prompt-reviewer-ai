import { useState } from "react";

export default function EnhancedPrompt({ originalPrompt, enhancedPrompt }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enhancedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="card">
      <div className="enhanced-header">
        <h2 className="section-title">Side-by-Side Comparison</h2>
        <button className="btn btn-copy" onClick={handleCopy}>
          {copied ? "Copied!" : "Copy Enhanced Prompt"}
        </button>
      </div>

      <div className="comparison-grid">
        <div className="comparison-col">
          <span className="comparison-label label-original">Original Prompt</span>
          <pre className="original-box">{originalPrompt}</pre>
        </div>
        <div className="comparison-col">
          <span className="comparison-label label-enhanced">Enhanced Prompt</span>
          <pre className="enhanced-box">{enhancedPrompt}</pre>
        </div>
      </div>
    </div>
  );
}