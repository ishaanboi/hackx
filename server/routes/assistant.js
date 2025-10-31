const express = require("express");
const router = express.Router();
const axios = require("axios");

router.post("/", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await axios.post(
      "https://api.perplexity.ai/chat/completions",
      {
        model: "llama-3.1-sonar-large-128k-chat",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`,
        },
      }
    );

    const answer = response.data?.choices?.[0]?.message?.content || "No response";
    res.json({ success: true, answer });
  } catch (err) {
    console.error("Perplexity API Error:", err.message);
    res.status(500).json({ success: false, msg: "Failed to connect to Perplexity API" });
  }
});

module.exports = router;
