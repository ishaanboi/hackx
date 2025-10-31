import express from "express";
import mongoose from "mongoose";
import pdf from "pdf-parse";
import Perplexity from "perplexityai";
import { GridFSBucket } from "mongodb";

const router = express.Router();

const client = new Perplexity({
  apiKey: process.env.PPLX_API_KEY || "pplx-your-api-key",
});

// ✅ Summarize route
router.get("/:filename", async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const bucket = new GridFSBucket(db, { bucketName: "uploads" });
    const file = await db.collection("uploads.files").findOne({ filename: req.params.filename });

    if (!file) return res.status(404).json({ error: "File not found" });

    const downloadStream = bucket.openDownloadStreamByName(req.params.filename);
    let data = Buffer.from([]);

    downloadStream.on("data", chunk => {
      data = Buffer.concat([data, chunk]);
    });

    downloadStream.on("end", async () => {
      const pdfData = await pdf(data);
      const text = pdfData.text;

      const response = await client.responses.create({
        model: "sonar-small-online",
        messages: [
          { role: "system", content: "You are a helpful medical report summarizer." },
          { role: "user", content: `Summarize this medical report:\n\n${text}` },
        ],
      });

      res.status(200).json({ summary: response.output_text });
    });

    downloadStream.on("error", err => {
      console.error(err);
      res.status(500).json({ error: "Error reading file" });
    });
  } catch (error) {
    console.error("💥 Error summarizing file:", error);
    res.status(500).json({ error: "Failed to summarize file" });
  }
});

export default router;
