import express from "express";
import { SearchItem } from "../controllers/Chat/SearchItem.js";

const router = express.Router();

// POST /api/chat/search
router.post("/search", SearchItem);

export default router;
