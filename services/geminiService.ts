import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, GeneratedPoem, GenerateOptions } from '../types';

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is available.");
  }
  return new GoogleGenAI({ apiKey });
};

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    meter: {
      type: Type.STRING,
      description: "اسم البحر الشعري (مثال: الطويل، البسيط، الكامل).",
    },
    summary: {
      type: Type.STRING,
      description: "ملخص موجز عن التحليل والزحافات والعلل الموجودة.",
    },
    verses: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          first: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              phonetic: { type: Type.STRING },
              pattern: { type: Type.STRING },
              tafilat: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    symbol: { type: Type.STRING },
                    original: { type: Type.STRING },
                    phoneticPart: { type: Type.STRING }
                  }
                }
              }
            },
            required: ["text", "phonetic", "pattern", "tafilat"]
          },
          second: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              phonetic: { type: Type.STRING },
              pattern: { type: Type.STRING },
              tafilat: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    symbol: { type: Type.STRING },
                    original: { type: Type.STRING },
                    phoneticPart: { type: Type.STRING }
                  }
                }
              }
            },
            required: ["text", "phonetic", "pattern", "tafilat"]
          }
        },
        required: ["first"]
      }
    }
  },
  required: ["meter", "verses", "summary"]
};

const generationSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    meter: { type: Type.STRING },
    verses: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING }
    },
    explanation: { type: Type.STRING }
  },
  required: ["title", "meter", "verses", "explanation"]
};

const MODEL_NAME = 'gemini-3.5-flash';

const handleApiError = (error: any) => {
  const msg = error?.message || "";
  if (msg.includes("Requested entity was not found") || msg.includes("429")) {
    return "لقد تجاوزت حصة الاستخدام أو أن مفتاح API غير صالح. يرجى استخدام مفتاح API مدفوع للمتابعة.";
  }
  return msg || "حدث خطأ غير متوقع.";
};

export const analyzePoetry = async (poemText: string): Promise<AnalysisResult> => {
  const ai = getAiClient();
  const systemInstruction = `أنت الخليل بن أحمد الفراهيدي، واضع علم العروض. قم بتحليل الشعر العربي وتقطيعه عروضياً بدقة. قواعد الكتابة العروضية: ما ينطق يكتب، فك التشديد، التنوين نون ساكنة، حذف همزة الوصل واللام الشمسية عند التقاء الساكنين.`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `حلل الأبيات:\n\n${poemText}`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });
    if (!response.text) throw new Error("استجابة فارغة من النموذج.");
    return JSON.parse(response.text) as AnalysisResult;
  } catch (error: any) {
    throw new Error(handleApiError(error));
  }
};

export const generatePoem = async (options: GenerateOptions): Promise<GeneratedPoem> => {
  const ai = getAiClient();
  const systemInstruction = `أنت شاعر عربي فحل. التزم بالبحر والوزن والقافية بدقة متناهية.`;
  const prompt = `ألف 3-5 أبيات عن: "${options.topic}" ${options.meter ? `بحر: ${options.meter}` : ''} ${options.mood ? `أسلوب: ${options.mood}` : ''}`;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: generationSchema,
      },
    });
    if (!response.text) throw new Error("استجابة فارغة من النموذج.");
    return JSON.parse(response.text) as GeneratedPoem;
  } catch (error: any) {
    throw new Error(handleApiError(error));
  }
};