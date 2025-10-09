import Item from "../../models/Item.js";

// POST /api/chat/search
export const SearchItem = async (req, res) => {
  try {
    const { query, mode, type } = req.body;

    let items;

    if (mode === "name") {
      // Search items by name only (case-insensitive)
      items = await Item.find({
        name: { $regex: query, $options: "i" },
      });
    } else if (mode === "match" && type) {
      // Match mode: show opposite type with similar name, description, or location
      const oppositeType = type === "Lost" ? "Found" : "Lost";

      items = await Item.find({
        type: oppositeType,
        $or: [
          { name: { $regex: query.name || "", $options: "i" } },
          { description: { $regex: query.description || "", $options: "i" } },
          { location: { $regex: query.location || "", $options: "i" } },
        ],
      });
    } else {
      return res.status(400).json({ ok: false, msg: "Invalid mode or type" });
    }

    res.json({ ok: true, items });
  } catch (error) {
    console.error("❌ Error searching items:", error);
    res.status(500).json({ ok: false, msg: "Error searching items" });
  }
};
