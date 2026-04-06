import { GoogleGenAI } from "@google/genai";

export const generatePlaceholderLogo = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: "Generate a high-quality, professional circular barbershop logo. The logo should be on a white circular background with a thick orange border. In the center, include a black mustache and a pair of scissors. Above the scissors, the text 'IBRAHIM & GUY'S' should be written in a bold, classic barbershop font. At the top, add a stylized black hair silhouette. The design should be clean, modern, and premium.",
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Logo generation error:", error);
  }
  return null;
};
