import { GoogleGenAI } from "@google/genai";

export const cleanLogo = async (base64Image: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: "image/png",
            },
          },
          {
            text: "Remove the orange circular border from this logo. Keep only the central white circle with the black logo elements (hair, text, scissors, mustache). Ensure the output is a clean circular logo without the outer orange ring. Return the image.",
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Logo cleaning error:", error);
  }
  return null;
};
