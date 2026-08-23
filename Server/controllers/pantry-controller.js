import { pool } from "../db/pool.js";
import { getSuggestions } from "../services/ai-suggestions.js";
export const createPantry = async (req, res) => {
    try {
        const { ingredient_name, quantity } = req.body;
        const result = await pool.query(`INSERT INTO pantries(user_id,ingredient_name,quantity,created_at) VALUES($1,$2,$3,$4) RETURNING *`, [req.user.id, ingredient_name, quantity, new Date()]);
        res.status(201).json({success:true,message:"Pantry Added!",pantry:result.rows[0]})
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}

export const getPantry = async (req, res) => {
    try {
        const result=await pool.query(`SELECT * FROM pantries WHERE user_id=$1 ORDER BY created_at DESC`,[req.user.id]);
        res.json({success:true,pantry:result.rows});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const deletePantry=async(req,res)=>{
    try {
        const{id}=req.params;
        const result=await pool.query(`DELETE FROM pantries WHERE user_id=$1 AND id=$2 RETURNING *`,[req.user.id,id]);
        if(result.rows.length===0){
            return res.status(400).json({success:false,message:"Pantry not found!"})
        }
        res.json({success:true,message:"Pantry Deleted!",pantry:result.rows[0]});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const generateSuggestions=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT ingredient_name,quantity FROM pantries WHERE user_id=$1 ORDER BY created_at DESC`,[req.user.id]);
        if(result.rows.length===0){
            return res.status(400).json({success:false,message:"Items not found!"})
        }
        const ingredients=result.rows.map(item=>`${item.ingredient_name}(${item.quantity})`).join(', ');
        const systemPrompt=`You are an AI cooking assistant.

Recommend recipes using the ingredients available in the user's pantry.

Return ONLY valid JSON.

The response must follow this structure:

{
  "suggestions": [
    {
      "name": "Recipe name",
      "description": "2 lines",
      "missing_ingredients": [],
      "cook_time": in minutes,
      "cuisine": ,
      "category": ,
    }
  ]
}

Rules:
- Return exactly 5 suggestions.
- Prioritize ingredients available in the pantry.
- Do not put unavailable ingredients inside available_ingredients.
- Put ingredients that are not in the pantry inside missing_ingredients.

`
  const userPrompt=`My Pantry contains ${ingredients} Suggest 5 recipes I can make using these ingredients.`;
   
   const response=await getSuggestions(systemPrompt,userPrompt);
   const content=response.choices[0].message.content;

   const suggestions=JSON.parse(content);

   res.json({
       success:true,
       suggestions:suggestions.suggestions,
   })
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}