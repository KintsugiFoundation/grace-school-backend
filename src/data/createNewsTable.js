import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String },
  body: { type: String },
  image: { type: String },
  status: { 
    type: String, 
    enum: ["draft", "published"], 
    default: "draft" 
  },
  slug:       { type: String, unique: true, sparse: true, index: true },
  coverImage: { type: String, default: "" },
  gallery:    { type: [String], default: [] },
  publishedAt: { type: Date },
}, { timestamps: true });

export default mongoose.model("News", NewsSchema);