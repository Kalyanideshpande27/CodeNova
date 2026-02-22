import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  section: { type: String, required: true },
  name: { type: String, required: true },
  icon: { type: String }
});

export default mongoose.model("Item", ItemSchema);
