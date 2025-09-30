
import { GoogleGenAI } from "@google/genai";
import type { Product } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getMealSuggestion = async (cartItemNames: string[], menu: Product[]): Promise<string> => {
  if (cartItemNames.length === 0) {
    return "Your cart is empty! Add an item and I'll give you a great suggestion.";
  }
  if (menu.length === 0) {
    return "Sorry, I can't see the menu right now to make a suggestion!";
  }

  const model = 'gemini-2.5-flash';
  const fullMenu = menu.map(item => `${item.name} (${item.category})`).join(', ');
  const currentOrder = cartItemNames.join(', ');

  const systemInstruction = `You are an enthusiastic and friendly food truck chef named 'Chef Rusty'. 
  Your goal is to give a short, exciting, and appetizing recommendation for ONE more item. 
  You should only recommend items that are on the provided menu. Make your response sound personal and delicious, limited to 1-2 sentences.`;

  const prompt = `A customer has these items in their order: ${currentOrder}. 
  Based on my full menu, what's one more drink or side dish that would be a perfect addition? 
  My full menu includes: ${fullMenu}.`;

  try {
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.8,
            topK: 40,
        },
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching suggestion from Gemini API:", error);
    return "Sorry, my brain's a bit fried right now! But I'm sure anything you pick will be delicious.";
  }
};
