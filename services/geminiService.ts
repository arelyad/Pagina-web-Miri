import { GoogleGenAI } from "@google/genai";
import { GiftOccasion } from "../types";

// Initialize the Gemini client
// Note: In a real production environment, ensure this is secure.
// The prompt instructions specify using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGiftSuggestion = async (
  occasion: GiftOccasion,
  recipientDetails: string,
  budget?: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      Actúa como un asistente experto de la tienda "Punto M | Crochet & Más".
      Recomienda un producto tejido a crochet basado en la siguiente información:
      
      Ocasión: ${occasion}
      Detalles del destinatario/gustos: ${recipientDetails}
      Presupuesto aproximado: ${budget || "No especificado"}

      Nuestro catálogo incluye: Amigurumis (muñecos personalizados), Sets para Bebé (zapatitos, sonajas), Llaveros y Decoración del hogar.
      
      Respuesta breve (máximo 60 palabras), tono amable y cálido, sugiriendo una opción personalizada concreta.
      No uses markdown complejo, solo texto plano.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "Lo siento, no pude generar una sugerencia en este momento. ¡Contáctanos directamente!";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Hubo un error conectando con el asistente. Por favor intenta más tarde o escríbenos por Instagram.";
  }
};