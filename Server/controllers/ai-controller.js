import { callGemini } from "../services/ai-service.js";
export const generateRecipe = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ success: false, message: "All fields are required!" })
        }
        const Airesult = await callGemini(`You are an AI chef.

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
}`)
        console.log("========== GEMINI OUTPUT ==========");
        console.log(Airesult);
         res.status(200).json({
            success: true,
            message: "Recipe generated successfully!",
            recipe:Airesult,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}