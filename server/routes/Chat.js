import express from "express";
import Item from "../models/Item.js";

const router = express.Router();

// POST /api/chat/search
router.post("/search", async (req, res) => {
  try {
    const { query, type } = req.body;

    // Basic text search in name, description, or location
    const items = await Item.find({
      type: type || "Lost",
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { location: { $regex: query, $options: "i" } },
      ],
    });

    if (!items.length) {
      return res.status(200).json({ message: "No items found", items: [] });
    }

    res.status(200).json({ items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
