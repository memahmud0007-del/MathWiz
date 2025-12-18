
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { MathProblem, Difficulty, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateMathProblem(difficulty: Difficulty, topic: string, language: Language): Promise<MathProblem> {
  const langName = language === 'bn' ? 'Bangla' : 'English';
  const prompt = `Generate a fun, kid-friendly math problem for level ${difficulty}. 
    Topic: ${topic}. 
    Language: The entire output (question, explanation, hint) MUST be in ${langName}.
    Make it engaging with a short story element (e.g., 'If a robot has 3 nuts and finds 2 more...').
    Provide exactly 4 multiple-choice options as an array of numbers (use standard digits), one of which must be the correct answer.
    Include a helpful, encouraging hint and a simple explanation for kids.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          answer: { type: Type.NUMBER },
          options: {
            type: Type.ARRAY,
            items: { type: Type.NUMBER }
          },
          explanation: { type: Type.STRING },
          hint: { type: Type.STRING }
        },
        required: ['question', 'answer', 'options', 'explanation', 'hint']
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}') as MathProblem;
  } catch (e) {
    console.error("Failed to parse math problem", e);
    return {
      question: language === 'bn' ? "৫ + ৫ কত হয়?" : "What is 5 + 5?",
      answer: 10,
      options: [8, 9, 10, 11],
      explanation: language === 'bn' ? "যখন তোমার ৫টি আঙুল আছে এবং আরও ৫টি যোগ কর, তখন তোমার ১০টি আঙুল হয়!" : "When you have 5 fingers and add 5 more, you have 10!",
      hint: language === 'bn' ? "তোমার দুই হাতের সব আঙুল গণনা করো!" : "Count all your fingers on both hands!"
    };
  }
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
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

export async function speakText(text: string): Promise<void> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return;

    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const decodedBytes = decode(base64Audio);
    const audioBuffer = await decodeAudioData(decodedBytes, audioCtx, 24000, 1);

    const source = audioCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioCtx.destination);
    source.start();
  } catch (error) {
    console.error("TTS error:", error);
  }
}
