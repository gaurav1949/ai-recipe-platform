import express from "express";
import { ImageGeneration } from "../controllers/image-controller.js";
const router=express.Router();
router.post('/',ImageGeneration);
export default router;