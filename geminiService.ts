import { GoogleGenAI, Type } from "@google/genai";
import { AiFoodAnalysis } from '../types';

const MODEL_NAME = 'gemini-2.5-flash';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to clean markdown code blocks if present
const cleanJsonString = (str: string) => {
  if (!str) return '{}';
  return str.replace(/```json\n?|\n?```/g, '').trim();
};

export const analyzeFoodImage = async (base64Image: string): Promise<AiFoodAnalysis> => {
  try {
    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const cleanBase64 = base64Image.split(',')[1] || base64Image;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          {
            text: `Analyze this image for food tracking. 
            Identify the food items, estimate their weight in grams, calories, and macronutrients (protein, carbs, fat).
            Be conservative with calorie estimates.
            If the image does not contain food, set isFood to false.

            IMPORTANT: 
            1. Provide the 'name' of each food item in Russian.
            2. Provide the 'reasoning' in Russian (brief description of what is seen).
            3. Ensure all text output is strictly in Russian language.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isFood: { type: Type.BOOLEAN },
            reasoning: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  weightGrams: { type: Type.NUMBER },
                  calories: { type: Type.NUMBER },
                  macros: {
                    type: Type.OBJECT,
                    properties: {
                      protein: { type: Type.NUMBER },
                      carbs: { type: Type.NUMBER },
                      fat: { type: Type.NUMBER },
                    },
                    required: ["protein", "carbs", "fat"]
                  }
                },
                required: ["name", "weightGrams", "calories", "macros"]
              }
            }
          },
          required: ["isFood", "items"]
        }
      }
    });

    const cleanText = cleanJsonString(response.text || '{}');
    const result = JSON.parse(cleanText);
    return result as AiFoodAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw new Error("Failed to analyze image. Please try again.");
  }
};