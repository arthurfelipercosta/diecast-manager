
import { GoogleGenAI, Type } from "@google/genai";
import { Car, THType } from "../types";

// Always use the required initialization format
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const identifyCarFromImage = async (base64Image: string): Promise<Partial<Car> | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { text: "Identifique este carrinho. Retorne JSON: marca (Hot Wheels, etc), fabricante (Nissan, etc), nome (Modelo completo), ano, serie, cor, borrachudo (bool), thType ('none', 'regular', 'super'), precoVenda (R$). Responda em Português." },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image.split(',')[1] || base64Image
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            marca: { type: Type.STRING },
            fabricante: { type: Type.STRING },
            nome: { type: Type.STRING },
            ano: { type: Type.INTEGER },
            serie: { type: Type.STRING },
            cor: { type: Type.STRING },
            borrachudo: { type: Type.BOOLEAN },
            thType: { type: Type.STRING, enum: ['none', 'regular', 'super'] },
            precoVenda: { type: Type.NUMBER }
          }
        }
      }
    });

    // Directly access the text property
    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    return null;
  } catch (error) {
    console.error("AI Identification failed:", error);
    return null;
  }
};