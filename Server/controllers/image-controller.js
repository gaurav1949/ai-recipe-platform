import { findingImage } from "../services/ai-image.js";
export const ImageGeneration=async(req,res)=>{
    try{
       const{name}=req.body;
       if(!name){
          return res.status(400).json({ success: false, message: "All fields are required!" })
       }
       const ImageUrl=await findingImage(name);
       res.send(ImageUrl.urls.regular);
    }
    catch(error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error."
        });
    }
}

