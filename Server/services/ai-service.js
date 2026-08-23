import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function callGemini(prompt) {
  try {
    console.log("Calling Gemini...");
    const interaction = await ai.interactions.create({
      model: "gemini-3.7-flash",
      input: prompt,
    });
    const text=interaction.output_text.trim();
    return JSON.parse(text);
  }
  catch(error){
      console.log("Gemini Error:",error);
      throw error;
  }
}

