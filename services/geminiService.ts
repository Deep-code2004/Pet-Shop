
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getPetCareTip(petType: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide one unique, short, and helpful care tip for a ${petType}. Keep it under 100 characters.`,
      config: {
        systemInstruction: "You are an expert pet caregiver from Maninagar Pet Shop. Provide warm, professional advice.",
      },
    });
    return response.text || "Keep your pet hydrated and happy!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Regular vet checkups are essential for a long, healthy life!";
  }
}
