
import { GoogleGenAI, Type } from "@google/genai";

// Assume API_KEY is set in the environment.
// In a real app, this would be handled securely and not hardcoded.
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  console.warn("API_KEY not found. Gemini features will be disabled.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateBrandSlogans = async (teamName: string, style: string): Promise<string[]> => {
    if (!API_KEY) return ["API Key not configured. Please add it to use this feature."];
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate 5 creative and catchy eSports team slogans for a team named "${teamName}". The desired style is "${style}".`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        slogans: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    }
                },
                temperature: 0.8,
            }
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.slogans || [];

    } catch (error) {
        console.error("Error generating brand slogans:", error);
        return ["Failed to generate slogans. Please try again."];
    }
};

export const generateLogoImage = async (prompt: string): Promise<string> => {
    if (!API_KEY) return "https://picsum.photos/seed/placeholder/512/512";
    
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: `A modern, minimalist eSports logo for: ${prompt}. Clean background, vector style, vibrant colors.`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        return "https://picsum.photos/seed/placeholder/512/512";
    } catch (error) {
        console.error("Error generating logo image:", error);
        return "https://picsum.photos/seed/placeholder-error/512/512";
    }
};
