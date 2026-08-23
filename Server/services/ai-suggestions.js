import { Groq } from "groq-sdk/client.js";
const groq=new Groq({apiKey:process.env.groq_api_key});
export const getSuggestions=async(promptSystem,promptUser)=>{
    return groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
      {
        role: "system",
        content: promptSystem,
      },
      {
        role: "user",
        content: promptUser,
      },
    ],
     temperature:0.5,
     max_completion_tokens:2000,
    })
}