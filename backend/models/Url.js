import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    originalUrl: { type: String, required: true },
    shortId: { type: String, required: true, unique: true }, // Changed to shortId and added unique
    clicks: { type: Number, default: 0 }, // ADD THIS LINE
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Url", urlSchema);
