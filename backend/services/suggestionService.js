const evaluateCriteria = (prompt) => {
  const lower = prompt.toLowerCase();
  const words = prompt.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // 1. Clarity
  const hasActionVerb = /\b(explain|write|create|build|generate|summarize|compare|draft|list|design|analyze|review|solve|refactor|describe|convert)\b/i.test(lower);
  const clarityPass = wordCount >= 5 && hasActionVerb;

  // 2. Context
  const hasContext = /\b(act as|you are|role:|for a|beginner|student|developer|audience|background|scenario|my project|assignment|interview|company|team)\b/i.test(lower);

  // 3. Specificity
  const hasSpecificity = wordCount >= 14 || /\b(focus on|using|about|include|specifically|such as|react|python|java|node|sql|api|javascript|html|css|pandas|budget|target)\b/i.test(lower);

  // 4. Constraints
  const hasConstraints = /\b(under \d+|limit|maximum|minimum|at least|no more than|do not|don't|avoid|without|tone|concise|brief|formal|simple|words|sentences|minutes)\b/i.test(lower);

  // 5. Expected Output Format
  const hasFormat = /\b(table|bullet|numbered|list|json|markdown|code|steps|headings|outline|summary|paragraph|csv|format|structure|sections)\b/i.test(lower);

  // 6. Examples
  const hasExamples = /\b(example|e\.g\.|for instance|such as|sample|input:|output:|->)\b/i.test(lower);

  const analysis = {
    clarity: {
      status: clarityPass ? "Strong" : wordCount >= 4 ? "Needs Improvement" : "Missing",
      detail: clarityPass
        ? "Uses a clear action verb and communicates the core request."
        : "The request is too short or lacks a clear action verb."
    },
    context: {
      status: hasContext ? "Strong" : "Missing",
      detail: hasContext
        ? "Provides helpful role, audience, or situational context."
        : "Does not specify who the response is for or what role the AI should adopt."
    },
    specificity: {
      status: hasSpecificity ? "Strong" : "Needs Improvement",
      detail: hasSpecificity
        ? "Includes specific topics, details, or scope."
        : "Too broad; adding exact subtopics or requirements will improve accuracy."
    },
    constraints: {
      status: hasConstraints ? "Strong" : "Missing",
      detail: hasConstraints
        ? "Defines boundaries such as length, tone, or exclusions."
        : "No limits on length, tone, complexity, or what to avoid."
    },
    expectedOutputFormat: {
      status: hasFormat ? "Strong" : "Missing",
      detail: hasFormat
        ? "Clearly states how the output should be structured."
        : "Does not specify whether you want bullets, a table, code, JSON, or a paragraph."
    },
    examples: {
      status: hasExamples ? "Strong" : "Missing",
      detail: hasExamples
        ? "Includes an example to guide output style or format."
        : "No sample input/output example is provided to remove ambiguity."
    }
  };

  const suggestions = [];
  const missingRequirements = [];
  const clarificationQuestions = [];

  if (!clarityPass) {
    suggestions.push({
      what: "Start with a clear action verb and state your exact goal.",
      why: "Ambiguous prompts force the AI to guess your intent, leading to generic answers.",
      where: "At the very beginning of your prompt."
    });
    missingRequirements.push("A clear primary task or action verb.");
    clarificationQuestions.push("What exact outcome do you want (e.g., an explanation, code snippet, summary, or plan)?");
  }

  if (!hasContext) {
    suggestions.push({
      what: "Add role and target audience context (e.g., 'Act as a tutor explaining to a beginner').",
      why: "Context adjusts vocabulary, depth, and tone to match your needs.",
      where: "Before the main instruction."
    });
    missingRequirements.push("Target audience or role context.");
    clarificationQuestions.push("Who is the intended audience (beginner, student, expert)?");
  }

  if (!hasSpecificity) {
    suggestions.push({
      what: "Narrow the scope by listing specific subtopics, tools, or requirements.",
      why: "Broad prompts return surface-level responses instead of actionable details.",
      where: "Inside the main instruction sentence."
    });
    missingRequirements.push("Specific scope, subtopics, or technologies.");
  }

  if (!hasConstraints) {
    suggestions.push({
      what: "Define constraints such as word count, tone, or items to exclude.",
      why: "Constraints prevent overly long, off-topic, or overly complex answers.",
      where: "After the main instruction as a 'Constraints:' line."
    });
    missingRequirements.push("Length, tone, or scope constraints.");
    clarificationQuestions.push("Do you have a preferred length limit or tone (e.g., under 200 words, formal, simple)?");
  }

  if (!hasFormat) {
    suggestions.push({
      what: "Specify the expected output format (bullet points, table, JSON, numbered steps, or code).",
      why: "Formatting instructions make the output immediately usable and easy to read.",
      where: "Near the end of the prompt under 'Output Format:'."
    });
    missingRequirements.push("Expected output format.");
  }

  if (!hasExamples && (/\b(json|format|classify|convert|extract|review|code|email|rewrite)\b/i.test(lower) || !clarityPass)) {
    suggestions.push({
      what: "Include 1-2 short input/output (few-shot) examples.",
      why: "Examples demonstrate the exact style and structure you expect better than abstract rules.",
      where: "At the end of the prompt under an 'Example:' section."
    });
    missingRequirements.push("Sample input/output example (recommended for structured tasks).");
  }

  return {
    analysis,
    suggestions,
    missingRequirements,
    clarificationQuestions
  };
};

module.exports = { evaluateCriteria };