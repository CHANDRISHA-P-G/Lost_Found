import Item from "../../models/Item.js";

const createItem = async (req, res) => {
  try {
    console.log("📥 Data received from frontend:", req.body);

    const newItem = new Item(req.body);
    await newItem.save();

    console.log("✅ Item saved:", newItem);
    res.status(200).json({ ok: true, msg: "Item created", item: newItem });
  } catch (error) {
    console.error("❌ Error creating item:", error);
    res.status(500).json({ ok: false, msg: "Error creating item" });
  }
};

export default createItem;
