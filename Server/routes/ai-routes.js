import express from "express";
import { generateRecipe } from "../controllers/ai-controller.js";
import { requireAuth } from "../middlewares/auth.js";
const router=express.Router();
router.post('/',generateRecipe);
export default router;