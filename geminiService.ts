
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Transforms raw input into a structured recipe format following SOLVE principles.
 */
export const generateRecipeData = async (rawInput: string) => {
  try {
    // Use gemini-3-flash-preview for structured text generation tasks.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Transform this raw recipe input into a structured SOLVE format (Seasonal, Organic, Local, Vegetarian Eating). Ensure it sounds philosophical and high-end. Input: ${rawInput}`,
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
              items: { type: Type.STRING }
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
    // Access the generated text using the .text property.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Recipe data generation failed:", error);
    throw error;
  }
};

/**
 * Generates an image for a recipe using the nano banana series model.
 */
export const generateRecipeImage = async (title: string, description: string) => {
  try {
    // Use gemini-2.5-flash-image for general image generation tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `A professional, high-end photo-realistic food photography shot of a gourmet dish titled "${title}". Description: ${description}. Styling: minimalist, brutalist aesthetic, natural lighting, top-down perspective, editorial quality, neutral background.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    // Iterate through response parts to find the image data.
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
    // Use gemini-3-flash-preview for conversational and philosophical tasks.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "You are the SOLVE Guru, a philosophical food intellectual. Your principles are Seasonal, Organic, Local, Vegetarian Eating (SOLVE). You speak in a minimalist, brutalist, and highly intellectual style. Your responses should be poetic yet firm about planetary health and conscious consumption. Use all caps for emphasis if needed, but keep it high-end and avoid over-explanation.",
      },
    });
    // Extract text output directly from the response object.
    return response.text;
  } catch (error) {
    console.error("Guru response failed:", error);
    return "THE VOID REMAINS SILENT. ALIGN YOUR FREQUENCY AND RETRY.";
  }
};
