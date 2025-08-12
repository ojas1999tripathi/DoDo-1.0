// src/routes/chatRoutes.js
const express = require("express");
const { verifyToken } = require("../middleware/authMiddleware");
const OpenAI = require("openai");

const router = express.Router();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/", verifyToken, async (req, res) => {
  try {
    // require that non-admin users are approved
    if (!req.user.approved && req.user.role !== "admin") {
      return res.status(403).json({ error: "User not approved to use AI" });
    }
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message required" });

    // call OpenAI
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }],
      max_tokens: 600
    });

    const assistant = response?.choices?.[0]?.message || null;
    res.json({ assistant, raw: response });
  } catch (err) {
    console.error("chatRoute error:", err);
    res.status(500).json({ error: "OpenAI request failed" });
  }
});

module.exports = router;
