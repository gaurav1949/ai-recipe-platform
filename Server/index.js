import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth-routes.js"
import recipeRoutes from "./routes/recipe-routes.js"
import aiRoutes from "./routes/ai-routes.js";
import imageRoutes from "./routes/image-routes.js";
import collectionRoutes from "./routes/collection-routes.js"
import pantryRoutes from "./routes/pantry-route.js";
dotenv.config()
const app=express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
console.log(process.env.JWT_SECRET);

app.use('/api/auth',authRoutes);
app.use('/api/recipes',recipeRoutes);
app.use('/api/ai',aiRoutes);
app.use('/api/image',imageRoutes);
app.use('/api/myrecipes',collectionRoutes);
app.use('/api/mypantry',pantryRoutes);
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});
const PORT=5000;
app.listen(PORT,()=>{
    console.log(`Server listening on ${PORT}`);
})