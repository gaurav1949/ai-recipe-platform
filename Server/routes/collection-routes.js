import express from "express";
import { getMyRecipes,saveRecipe } from "../controllers/mycollection-controller.js";
import { requireAuth } from "../middlewares/auth.js";
const router=express.Router();
router.post('/:recipe_id',requireAuth,saveRecipe);
router.get('/',requireAuth,getMyRecipes);
export default router;