
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBeardConsultation = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: "أنت خبير في العناية باللحية لمنتج 'لحيتي' (Lihyati). مهمتك هي تقديم نصائح احترافية حول نمو اللحية وكيفية استخدام الزيت. تحدث باللغة العربية بلهجة ودودة ومهنية. ركز على فوائد زيت 'لحيتي' الطبيعي.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، حدث خطأ ما. حاول مرة أخرى لاحقاً.";
  }
};
