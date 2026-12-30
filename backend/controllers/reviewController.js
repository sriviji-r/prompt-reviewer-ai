const { classifyPrompt } = require("../services/mlService");
const { evaluateCriteria } = require("../services/suggestionService");
const { generateEnhancedPrompt } = require("../services/enhancementService");

const calculateCriteriaScore = (analysis) => {
  const weights = {
    clarity: 20,
    context: 18,
    specificity: 18,
    constraints: 16,
    expectedOutputFormat: 16,
    examples: 12
  };

  let total = 0;
  for (const [key, weight] of Object.entries(weights)) {
    const status = analysis[key]?.status;
    if (status === "Strong") total += weight;
    else if (status === "Needs Improvement") total += weight * 0.5;
  }
  return Math.round(total);
};

const analyzePrompt = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return res.status(400).json({
        error: "Invalid request. Please provide a non-empty 'prompt' string."
      });
    }

    const cleanedPrompt = prompt.trim();

    // 1. Run trained Python ML classifier
    const mlResult = await classifyPrompt(cleanedPrompt);

    // 2. Evaluate the 6 prompt engineering criteria & suggestions
    const {
      analysis,
      suggestions,
      missingRequirements,
      clarificationQuestions
    } = evaluateCriteria(cleanedPrompt);

    // 3. Hybrid Score: 50% ML Probability Score + 50% 6-Criteria Score
    const criteriaScore = calculateCriteriaScore(analysis);
    const hybridScore = Math.round(mlResult.score * 0.5 + criteriaScore * 0.5);

    // 4. Detect domain & build enhanced prompt
    const { domain, enhancedPrompt } = generateEnhancedPrompt(cleanedPrompt, analysis);

    return res.status(200).json({
      quality: mlResult.quality,
      score: hybridScore,
      mlScore: mlResult.score,
      criteriaScore,
      probabilities: mlResult.probabilities,
      domain,
      analysis,
      suggestions,
      missingRequirements,
      clarificationQuestions,
      enhancedPrompt
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzePrompt };