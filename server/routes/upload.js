import express from "express";
import File from "../models/File.js"; // create this model
const router = express.Router();

// POST new file
router.post("/", async (req, res) => {
  try {
    const { userId, name, size, type, uploadedAt, summary } = req.body;

    const newFile = new File({
      userId,
      name,
      size,
      type,
      uploadedAt,
      summary,
    });

    await newFile.save();
    res.status(201).json(newFile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving file" });
  }
});

// GET files for a user
router.get("/:userId", async (req, res) => {
  try {
    const files = await File.find({ userId: req.params.userId });
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: "Error fetching files" });
  }
});

export default router;
