
import { GoogleGenAI, Type, Modality, LiveServerMessage } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  // Fast low-latency responses for simple queries
  async getQuickHoroscope(sign: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite-latest',
      contents: `Provide a quick, optimistic daily horoscope for ${sign}. Keep it under 50 words.`,
    });
    return response.text;
  },

  // Deep Kundli analysis using Thinking Mode
  async analyzeKundli(details: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Perform a complex Kundli (Birth Chart) analysis based on these details: ${details}. Provide deep insights into career, health, and relationships.`,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text;
  },

  // Image analysis for Palmistry/Face reading
  async analyzeImage(base64Data: string, type: 'palm' | 'face') {
    const ai = getAI();
    const prompt = type === 'palm' 
      ? "Analyze the lines on this palm according to traditional palmistry. Be insightful and detailed."
      : "Perform a face reading analysis on this person. Discuss character traits and destiny based on facial features.";
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
          { text: prompt }
        ]
      }
    });
    return response.text;
  },

  // Audio transcription
  async transcribeAudio(base64Audio: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Audio, mimeType: 'audio/wav' } },
          { text: "Transcribe the following audio accurately." }
        ]
      }
    });
    return response.text;
  },

  // General AI Chatbot for complex questions
  async chatWithAstro(message: string) {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: message,
      config: {
          systemInstruction: "You are a world-class professional astrologer named Acharya Gemini. You provide compassionate, wise, and spiritually grounded advice based on Vedic and Western astrology. Always maintain a mystical yet professional tone."
      }
    });
    return response.text;
  }
};

// --- Live API Helper Methods ---
export function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
