// backend/controllers/aiController.js
const axios = require("axios");
const Ticket = require("../models/Ticket"); // adjust path/name if different
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models";

const getModelName = () => process.env.GEMINI_MODEL || "gemini-pro"; // change per your account

// Helper: call Gemini and return parsed JSON (we instruct model to return JSON)
async function callGeminiReturnJSON(prompt) {
  const model = getModelName();
  const url = `${GEMINI_URL}/${model}:generateContent`;

  // AI ko clearly bol rahe hain ke sirf JSON return kare
  const wrapperPrompt = `
Please analyze the following IT support ticket description and RETURN ONLY valid JSON (no extra text).
JSON schema:
{
  "summary": "short summary (1-2 sentences)",
  "sentiment": "positive|neutral|negative",
  "urgency": "low|medium|high",
  "recommendation": "short suggested next action"
}
Ticket description:
${prompt}
`;

  try {
    const resp = await axios.post(
      url,
      {
        // ✅ Correct Gemini input format (fixed)
        contents: [
          {
            role: "user",
            parts: [
              {
                text: wrapperPrompt
              }
            ]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        timeout: 20000,
      }
    );

    // ✅ Extract AI response
    let rawText = "";
    if (resp.data && resp.data.candidates?.length > 0) {
      const cand = resp.data.candidates[0];
      rawText = cand.content?.parts?.[0]?.text || "";
    }

    let jsonText = rawText.trim();
    const firstBrace = jsonText.indexOf("{");
    const lastBrace = jsonText.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1) {
      jsonText = jsonText.slice(firstBrace, lastBrace + 1);
    }

    return JSON.parse(jsonText);
  } catch (err) {
    console.error("callGeminiReturnJSON error:", err?.response?.data || err.message);
    throw new Error("AI call failed");
  }
}

// Controller: generate AI for a ticket by id
const generateAiForTicket = async (req, res) => {
  try {
    const ticketId = req.params.id;
    const ticket = await Ticket.findById(ticketId);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    // permission: owner or admin
    if (req.user.role !== "admin" && String(ticket.createdBy) !== String(req.user._id)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const parsed = await callGeminiReturnJSON(ticket.description || ticket.title || "");

    // Save AI fields on ticket (safe fallback)
    ticket.aiSummary = parsed.summary || ticket.aiSummary || null;
    ticket.aiRecommendation = parsed.recommendation || ticket.aiRecommendation || null;
    ticket.aiSentiment = parsed.sentiment || ticket.aiSentiment || null;
    ticket.aiUrgency = parsed.urgency || ticket.aiUrgency || null;
    ticket.aiGeneratedAt = new Date();
    await ticket.save();

    return res.json({ ticket, ai: parsed });
  } catch (err) {
    console.error("generateAiForTicket error:", err.message || err);
    return res.status(500).json({ message: "AI processing failed" });
  }
};

// Controller: generate AI for a provided text (quick test)
const generateAiForText = async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ message: "description required" });
    const parsed = await callGeminiReturnJSON(description);
    return res.json({ ai: parsed });
  } catch (err) {
    console.error("generateAiForText error:", err);
    return res.status(500).json({ message: "AI processing failed" });
  }
};

module.exports = { generateAiForTicket, generateAiForText };
