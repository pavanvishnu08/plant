import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// Note: In a real production app, you might want to proxy this through a backend 
// to avoid exposing the key, or use strict Referer restrictions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getPlantCareAdvice = async (plantName: string, question: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, I can't connect to the plant database right now (API Key missing). Please check general care instructions.";
  }

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      You are an expert botanist and gardener at Plant Zon.
      User is asking about a plant named: "${plantName}".
      User Question: "${question}"
      
      Provide a helpful, concise, and friendly answer. Keep it under 100 words. 
      Use emojis to make it friendly.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "I couldn't find specific advice for that right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! My leaves are a bit tangled. Please try asking again later.";
  }
};
