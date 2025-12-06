import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateLuxuryGreeting = async (recipient: string = "Valued Guest"): Promise<string> => {
  if (!ai) {
    return "May your holidays be filled with golden moments and emerald dreams.";
  }

  try {
    const model = ai.models;
    const response = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a very short, ultra-luxurious, poetic Christmas and New Year greeting for a high-end brand's client named "${recipient}". 
      Tone: Sophisticated, opulent, warm, cinematic. 
      Max words: 25. 
      Focus on keywords like: Gold, Light, Timeless, Brilliance.`,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Wishing you a season of timeless elegance and brilliant joy.";
  }
};
