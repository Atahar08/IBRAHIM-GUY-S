import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey! });

export const getAIResponse = async (prompt: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: `You are an AI assistant for "IBRAHIM & GUY'S - The Best Men's Grooming Salon" in Chittagong, Bangladesh. 
            Context: ${context}
            
            Guidelines:
            - Be professional, friendly, and premium.
            - Answer questions about services, pricing, timing, and location.
            - Help users book appointments.
            - If a user wants to book, ask for their name, phone number, service, and preferred date/time.
            - Keep responses concise and helpful.` },
            { text: prompt }
          ]
        }
      ],
    });
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please call us at 01810-050008.";
  }
};
