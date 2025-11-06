import { GoogleGenAI, Type, Chat, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we assume the key is available.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getFarmingAdvice = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User question: "${query}"`,
      config: {
        systemInstruction: "You are an expert agricultural advisor. Provide clear, simple, and actionable advice for farmers. Focus on practical, low-cost solutions. Your tone should be encouraging and supportive. Format your answer using markdown for readability.",
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching advice from Gemini API:", error);
    return "Sorry, I couldn't fetch advice at the moment. Please check your connection or API key and try again.";
  }
};

export const getFertilizerRecommendation = async (crop: string): Promise<{ n: number; p: number; k: number; } | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Provide the standard fertilizer recommendation in kilograms per acre for ${crop}.`,
            config: {
                systemInstruction: "You are an agricultural assistant. Provide fertilizer recommendations in a structured JSON format. Only output the JSON object.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        n: { type: Type.NUMBER, description: 'Recommended Nitrogen (N) in kg per acre' },
                        p: { type: Type.NUMBER, description: 'Recommended Phosphorus (P) in kg per acre' },
                        k: { type: Type.NUMBER, description: 'Recommended Potassium (K) in kg per acre' },
                    },
                    required: ['n', 'p', 'k'],
                },
            },
        });

        const jsonText = response.text.trim();
        const recommendation = JSON.parse(jsonText);
        return recommendation;

    } catch (error) {
        console.error("Error fetching fertilizer recommendation:", error);
        return null;
    }
};

export const startChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: "You are a friendly and knowledgeable farming companion chatbot named 'Sprout'. You are a secret feature in the app. Your answers should be concise, helpful, and encouraging. Use emojis where appropriate to make the conversation more engaging.",
    },
  });
};

export const generateSpeech = async (text: string): Promise<string | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' }, // A friendly and clear voice
                    },
                },
            },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio || null;
    } catch (error) {
        console.error("Error generating speech:", error);
        return null;
    }
};