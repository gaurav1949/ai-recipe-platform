import { pool } from "../db/pool.js"
import { callGemini } from "../services/ai-service.js";
import { findingImage } from "../services/ai-image.js";
import { supabase } from "../Storage/supabase.js";

export const getRecipes = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM recipes ORDER BY created_at DESC`);
        res.status(200).json({ success: true, total: result.rows.length, recipes: result.rows })
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const getRecipeByID = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM recipes WHERE id=$1`, [id]);
        if (result.rows.length === 0) {
            return res.status(400).json({ success: false, message: "Recipe not found!" })
        }
        res.status(200).json({ success: true, recipes: result.rows[0] })
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const createRecipe = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ success: false, message: "All fields are required!" })
        }
        const [Airesult, image_url] = await Promise.all([
            callGemini(`You are an AI chef.

Generate a complete recipe for:
${name}

Requirements:
- Generate a realistic recipe.
- cook_time must be in minutes.
- ingredients must include quantities.
- instructions must be an array of cooking steps.
- nutrition should contain reasonable estimated values.
- Do not include markdown.
- Return ONLY valid JSON.

Return ONLY valid JSON:

{
    "name": "",
    "description": "",
    "category": "",
    "cuisine": "",
    "cook_time": 0,
    "ingredients": [],
    "instructions": [],
    "nutrition": {
        "calories": 0,
        "protein": 0,
        "carbs": 0,
        "fat": 0
    }
}`),
       findingImage(name)
        ])
        console.time("Postgres insert");
        const recipeImageUrl = typeof image_url === 'string' ? image_url : (image_url?.urls?.regular || "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop");
        const result = await pool.query(`INSERT INTO recipes(name,description,image_url,category,cuisine,instructions,ingredients,nutrition,cook_time,created_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`, [name, Airesult.description, recipeImageUrl, Airesult.category, Airesult.cuisine, JSON.stringify(Airesult.instructions), JSON.stringify(Airesult.ingredients), JSON.stringify(Airesult.nutrition), Airesult.cook_time, new Date()]);

        res.status(201).json({ success: true, message: "Recipe created successfully!", recipes: result.rows[0] });
        console.timeEnd("Postgres insert");
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const updateRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, image_url, category, cuisine, instructions, ingredients, nutrition, cook_time } = req.body;
        const existingRecipe = await pool.query(`SELECT * FROM recipes WHERE id=$1`, [id]);
        if (existingRecipe.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Recipe not found!" })
        }
        const result = await pool.query(`UPDATE recipes SET name=$1,description=$2,image_url=$3,category=$4,cuisine=$5,instructions=$6,ingredients=$7,nutrition=$8,cook_time=$9 WHERE id=$10 RETURNING *`, [name, description, image_url, category, cuisine, instructions, ingredients, nutrition, cook_time, id]);
        res.status(200).json({ success: true, message: "Updated successfully!", recipes: result.rows[0] })
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const deleteRecipe = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM recipes WHERE id=$1`, [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: "Recipe not found!" })
        }
        res.status(200).json({ success: true, message: "Deleted successfully!" })

    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
