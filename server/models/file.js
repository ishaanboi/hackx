import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: String,
  size: Number,
  type: String,
  uploadedAt: String,
  summary: String,
});

export default mongoose.model("File", fileSchema);
