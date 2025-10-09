import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ["Lost", "Found"], required: true },
  location: { type: String },
  date: { type: String },
  number: { type: String },
  img: [{ type: String }],
  userId: { type: String, required: true },
}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);

export default Item;
