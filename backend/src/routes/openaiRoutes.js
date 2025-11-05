import express from "express";
const router = express.Router();
import { askAI, getHistory } from "../controllers/openaiController.js";

router.post("/ask", askAI);
router.get("/history", getHistory);

export default router;
