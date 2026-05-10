import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function chatWithAI(message: string, history: { role: 'user' | 'model', text: string }[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are NexusAI, the intelligent core of NexusOS. You are helpful, technical, and can assist with system tasks, coding, or general questions. Keep responses concise and formatted for a terminal interface."
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Error communicating with NexusAI. Please check your connection.";
  }
}
