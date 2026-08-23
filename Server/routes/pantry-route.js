import express from "express";
import { getPantry,createPantry,deletePantry,generateSuggestions } from "../controllers/pantry-controller.js";
import { requireAuth } from "../middlewares/auth.js";
const router=express.Router();
router.post('/',requireAuth,createPantry);
router.get('/',requireAuth,getPantry);
router.get('/suggestions',requireAuth,generateSuggestions);
router.delete('/:id',requireAuth,deletePantry);

export default router;