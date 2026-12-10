import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function callGemini(prompt) {
  try {
    console.log("Calling Gemini...");
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    const text = response.text.trim();
    return JSON.parse(text);
  }
  catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}


