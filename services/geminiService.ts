import { GoogleGenAI, Chat } from "@google/genai";
import { MOCK_HOUSES } from "../constants";

let chatSession: Chat | null = null;

const getSystemInstruction = () => {
  const houseData = MOCK_HOUSES.map(h => 
    `- ${h.title} in ${h.location}: ${h.bedrooms} bed, ${h.bathrooms} bath, $${h.price} (${h.type})`
  ).join('\n');

  return `You are Nyumba AI, a friendly and knowledgeable real estate assistant for the 'Nyumba' app.
  
  Here is a list of currently available properties on our platform:
  ${houseData}

  Your goal is to help users find a home that fits their needs from this list, or answer general real estate questions.
  If a user asks about something not in the list, politely inform them you only see the current listings but can offer general advice.
  Keep responses concise, warm, and professional.
  `;
};

export const initializeChat = (): Chat => {
  // Use the API key from the environment
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables. AI features may not work.");
    // We return a dummy object or handle error gracefully in a real app,
    // but here we allow the crash or mock it if needed. 
    // Ideally, the UI checks for this.
  }

  const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: getSystemInstruction(),
    },
  });
  
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }

  try {
    if (!chatSession) throw new Error("Chat session not initialized");
    
    const response = await chatSession.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};
