// /pages/api/summarize.js
import Perplexity from "perplexityai";

const client = new Perplexity({
  apiKey: process.env.PPLX_API_KEY, // ⚠️ Move your key to .env.local
});

export default async function handler(req, res) {
  console.log("🧩 /api/summarize route hit");

  if (req.method !== "POST") {
    console.log("⛔ Wrong method:", req.method);
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { text } = req.body;
    console.log("📄 Received text length:", text?.length);

    if (!text) {
      console.log("❌ No text provided");
      return res.status(400).json({ error: "No text provided" });
    }

    const response = await client.responses.create({
      model: "sonar-small-online",
      messages: [
        {
          role: "system",
          content: "You are a helpful medical report summarizer.",
        },
        {
          role: "user",
          content: `Summarize this medical text in a clear and concise way:\n\n${text}`,
        },
      ],
    });

    console.log(
      "✅ Perplexity API responded:",
      response.output_text?.slice(0, 120)
    );

    return res
      .status(200)
      .json({ summary: response.output_text || "No summary generated." });
  } catch (error) {
    console.error("💥 Error summarizing file:", error);
    return res.status(500).json({ error: "Failed to summarize file" });
  }
}
