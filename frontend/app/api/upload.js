import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import { GridFsStorage } from "multer-gridfs-storage";

const router = express.Router();

// Mongo connection
const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/healthassist";
const conn = mongoose.createConnection(mongoURI);

// GridFS setup
let gfs, gridfsBucket;
conn.once("open", () => {
  gridfsBucket = new mongoose.mongo.GridFSBucket(conn.db, { bucketName: "uploads" });
  gfs = gridfsBucket;
  console.log("✅ GridFS connected");
});

// Multer storage engine
const storage = new GridFsStorage({
  url: mongoURI,
  file: (req, file) => {
    return {
      filename: `${Date.now()}-${file.originalname}`,
      bucketName: "uploads",
    };
  },
});

const upload = multer({ storage });

// Upload route
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ msg: "No file uploaded" });
  res.json({
    msg: "File uploaded successfully",
    file: req.file,
  });
});

// Get all uploaded files
router.get("/", async (req, res) => {
  try {
    const files = await conn.db.collection("uploads.files").find().toArray();
    res.json(files);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch files", error: err.message });
  }
});

// Download specific file
router.get("/:filename", async (req, res) => {
  try {
    const file = await conn.db.collection("uploads.files").findOne({ filename: req.params.filename });
    if (!file) return res.status(404).json({ msg: "File not found" });
    const readStream = gridfsBucket.openDownloadStreamByName(req.params.filename);
    readStream.pipe(res);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching file", error: err.message });
  }
});

export default router;
