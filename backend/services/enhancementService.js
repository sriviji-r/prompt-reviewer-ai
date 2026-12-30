const detectDomain = (prompt) => {
  const lower = prompt.toLowerCase();

  if (/\b(code|python|java|javascript|react|node|sql|api|script|function|bug|error|html|css|program|algorithm|debug)\b/i.test(lower)) {
    return {
      domain: "Coding & Development",
      role: "Act as a senior software engineer and patient mentor.",
      format:
        "- Start with a brief explanation of the approach.\n- Provide clean, well-commented code.\n- Include a short usage example and expected output.",
      fewShot: `\n\nExample:\nInput: Write a function to reverse a string.\nOutput: Provide the function code with inline comments, followed by: reverseString("hello") -> "olleh".`
    };
  }

  if (/\b(email|mail|letter|message|application|linkedin|caption|post|blog|essay|draft|rewrite)\b/i.test(lower)) {
    return {
      domain: "Writing & Communication",
      role: "Act as a professional communication coach and editor.",
      format:
        "- Include a clear subject line or headline.\n- Keep the body polite, structured, and concise (under 150–200 words).\n- Use placeholders like [Name] and [Date] where needed.",
      fewShot: `\n\nExample:\nSubject: Request for Meeting - [Topic]\nDear [Name], I hope you are doing well...`
    };
  }

  if (/\b(summarize|summary|tldr|key points|takeaways|notes|abstract|bullet)\b/i.test(lower)) {
    return {
      domain: "Summarization",
      role: "Act as a concise research analyst.",
      format:
        "- Provide 3–5 bullet points summarizing the core ideas.\n- Highlight key takeaways or action items at the end.",
      fewShot: ""
    };
  }

  if (/\b(data|csv|pandas|excel|chart|dataset|analyze|metrics|sql query|revenue|report|statistics)\b/i.test(lower)) {
    return {
      domain: "Data Analysis",
      role: "Act as an experienced data analyst.",
      format:
        "- Outline the analysis steps clearly.\n- Present findings in a summary table or clean code/query.\n- Mention assumptions and edge cases (such as missing values).",
      fewShot: ""
    };
  }

  if (/\b(explain|what is|how does|describe|difference between|teach|compare|study|exam|roadmap|plan)\b/i.test(lower)) {
    return {
      domain: "Study & Explanation",
      role: "Act as an experienced teacher explaining clearly to a college student.",
      format:
        "- Start with a 2-sentence plain-English definition.\n- Break down the key concepts using bullet points.\n- Include one simple real-world analogy or comparison table.",
      fewShot: `\n\nExample:\nConcept: API\nDefinition: An API is a messenger that lets two software applications communicate.\nAnalogy: Like a waiter taking your order to the kitchen and bringing back your food.`
    };
  }

  return {
    domain: "General Task",
    role: "Act as a knowledgeable subject-matter expert.",
    format: "- Provide the response using clear headings and concise bullet points.",
    fewShot: ""
  };
};

const generateEnhancedPrompt = (originalPrompt, analysis) => {
  const { domain, role, format, fewShot } = detectDomain(originalPrompt);

  const cleanTask = originalPrompt
  .trim()
  .replace(/^act as [^.]+\.\s*/i, "");

  const enhanced = [
    `Role: ${role}`,
    ``,
    `Task: ${originalPrompt.trim()}`,
    ``,
    `Requirements & Constraints:`,
    `- Tailor the depth and vocabulary for a beginner-to-intermediate audience.`,
    `- Keep the response focused, accurate, and free of unnecessary fluff.`,
    analysis.constraints.status === "Missing"
      ? `- Keep the response concise (under 250–300 words unless detailed code is required).`
      : `- Follow all constraints mentioned in the task.`,
    ``,
    `Output Format:`,
    format
  ].join("\n");

  return {
    domain,
    enhancedPrompt: (enhanced + fewShot).trim()
  };
};

module.exports = { generateEnhancedPrompt, detectDomain };