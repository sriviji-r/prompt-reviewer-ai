const express = require("express");
const { analyzePrompt } = require("../controllers/reviewController");

const router = express.Router();

router.post("/analyze", analyzePrompt);

module.exports = router;