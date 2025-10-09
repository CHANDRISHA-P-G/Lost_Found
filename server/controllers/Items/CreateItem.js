import Item from "../../models/Item.js";

// Controller to create a new Lost/Found item
const createItem = async (req, res) => {
  try {
    console.log("📥 Data received from frontend:", req.body);

    // Temporarily handle both authenticated and unauthenticated users
    let userId = null;

    // If using authentication middleware later
    if (req.user && req.user._id) {
      userId = req.user._id;
    } else {
      // 🔧 Temporary fallback (until login is integrated)
      userId = "000000000000000000000000"; // Dummy userId (replace later with real user ID)
      console.warn("⚠️ No authenticated user found. Using dummy userId for now.");
    }

    // Create new item
    const newItem = new Item({
      ...req.body,  // name, description, type, location, date, number, img
      userId,
    });

    // Save to database
    await newItem.save();

    console.log("✅ Item saved:", newItem);
    res.status(201).json({
      ok: true,
      msg: "Item created successfully",
      item: newItem,
    });
  } catch (error) {
    console.error("❌ Error creating item:", error);

    // Handle validation or other errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        ok: false,
        msg: error.message,
        errors: error.errors,
      });
    }

    res.status(500).json({
      ok: false,
      msg: "Server error: Unable to create item",
    });
  }
};

export default createItem;
