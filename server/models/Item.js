import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  number: { type: String, required: true },
  img: [{ type: String }], // multiple images
  userId: { type: String }, // optional
});

const Item = mongoose.model("Item", itemSchema);

export default Item;
