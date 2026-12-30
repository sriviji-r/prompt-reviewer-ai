const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const analyzePromptApi = async (prompt) => {
  const response = await fetch(`${API_BASE_URL}/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to analyze prompt.");
  }

  return data;
};