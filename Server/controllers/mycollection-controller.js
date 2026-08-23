import { pool } from "../db/pool.js";
export const saveRecipe=async(req,res)=>{
    try{
        const{recipe_id}=req.params;
        const result=await pool.query(`INSERT INTO mycollection(user_id,recipe_id,created_at) VALUES($1,$2,$3) RETURNING *`,[req.user.id,recipe_id,new Date()]);
        res.status(201).json({success:true,message:"Recipe added to my collection!",recipes:result.rows[0]});
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}
export const getMyRecipes=async(req,res)=>{
    try{
       const result=await pool.query(`SELECT recipes.* FROM mycollection JOIN recipes ON recipes.id=mycollection.recipe_id WHERE mycollection.user_id=$1 ORDER BY mycollection.created_at DESC`,[req.user.id]);
       res.json({success:true,recipes:result.rows}) 
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}