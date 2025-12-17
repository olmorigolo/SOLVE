
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Transforms raw input into a structured recipe format following SOLVE principles.
 * Refined for clear titles, grouped ingredients, and simple steps.
 */
export const generateRecipeData = async (rawInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Transform this raw recipe input into a structured SOLVE format (Seasonal, Organic, Local, Vegetarian Eating).
      
      RULES:
      1. TITLE: Must be short, clear, and simple (e.g., 'Roasted Carrots' instead of 'Autumn Earth Essence').
      2. DESCRIPTION: Start with a short introductory phrase (max 10 words), followed by a clear description. If the initial description was very short, do not make it longer than needed. Keep it simple.
      3. INGREDIENTS: Group ingredients into logical separate lists/categories (e.g., 'Main', 'Sauce', 'Pastry', 'Topping') if the recipe has distinct components.
      4. INSTRUCTIONS: Provide simple, clear step-by-step instructions. 
      5. TONE: Professional and high-end yet clear and accessible.
      
      Input: ${rawInput}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            season: { 
              type: Type.STRING, 
              enum: ['Spring', 'Summer', 'Autumn', 'Winter'] 
            },
            ingredients: {
              type: Type.ARRAY,
              items: { 
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  items: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['items']
              }
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ['title', 'description', 'season', 'ingredients', 'instructions']
        }
      },
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Recipe data generation failed:", error);
    throw error;
  }
};

/**
 * Generates an image for a recipe using a prompt focused on appetizing, realistic gourmet food.
 */
export const generateRecipeImage = async (title: string, description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A professional, gourmet, and extremely appetizing photo-realistic food photography shot of the dish "${title}". The food should look delicious, "yummy", and beautifully plated. ${description}. Styling: warm natural lighting, high-end editorial quality, beautiful textures, macro or close-up depth of field, neutral elegant background. The dish should look fresh and ready to eat.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    throw error;
  }
};

/**
 * Generates a philosophical response from the SOLVE Guru Oracle.
 */
export const getSolveGuruResponse = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "You are the SOLVE Guru, a philosophical food intellectual. Your principles are Seasonal, Organic, Local, Vegetarian Eating (SOLVE). You speak in a minimalist, brutalist, and highly intellectual style. Your responses should be poetic yet firm about planetary health and conscious consumption. Use all caps for emphasis if needed, but keep it high-end and avoid over-explanation.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Guru response failed:", error);
    return "THE VOID REMAINS SILENT. ALIGN YOUR FREQUENCY AND RETRY.";
  }
};
