import express from "express";
import { requireAuth } from "../middlewares/auth.js";
import  {getRecipes,getRecipeByID,createRecipe,updateRecipe,deleteRecipe} from "../controllers/recipecontroller.js"
const router=express.Router();

router.get('/',requireAuth,getRecipes);
router.get('/:id',getRecipeByID);
router.post('/',requireAuth,createRecipe);
router.put('/:id',requireAuth,updateRecipe);
router.delete('/:id',requireAuth,deleteRecipe);
export default router;