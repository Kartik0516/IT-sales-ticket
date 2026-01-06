// backend/routes/aiRoutes.js

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  generateAiForTicket,
  generateAiForText,
} = require("../controllers/aiController");

// ===============================
// @route   POST /api/ai/tickets/:id/ai-summary
// @desc    Generate AI summary, sentiment & recommendation for an existing ticket
// @access  Private
// ===============================
router.post("/tickets/:id/ai-summary", protect, async (req, res) => {
  try {
    await generateAiForTicket(req, res);
  } catch (error) {
    console.error("Error in /tickets/:id/ai-summary:", error.message);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// ===============================
// @route   POST /api/ai/ai-summary
// @desc    Generate AI summary directly from text in request body
// @access  Private
// ===============================
router.post("/ai-summary", protect, async (req, res) => {
  try {
    await generateAiForText(req, res);
  } catch (error) {
    console.error("Error in /ai-summary:", error.message);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;
