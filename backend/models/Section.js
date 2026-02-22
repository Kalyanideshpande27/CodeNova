import mongoose from "mongoose";

const SectionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: { type: String }
});

export default mongoose.model("Section", SectionSchema);
