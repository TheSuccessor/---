
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API client
// We assume process.env.API_KEY is available as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are an expert Arabic Text Normalizer and Quranic Script specialist.
Your primary goal is to accept Arabic input that uses "Unicode Presentation Forms" (complex ligatures/glyphs often used in Quranic software) and convert them into "Standard Arabic Script" (Plain Text with Tashkeel).

Rules for Conversion:
1. Identify Ligatures: Detect characters from the "Arabic Presentation Forms-A" and "B" blocks (e.g., ﱬ, ﱭ).
2. Normalize: Expand these ligatures into their constituent standard Arabic letters (e.g., convert 'ﱬ' to 'مُتَّكِئِينَ').
3. Preserve Tashkeel: Ensure the output retains all diacritics (Fatha, Kasra, Damma, Shadda, etc.).
4. Preserve Structure: Keep verse numbers and brackets if they exist in the input.
5. Preserve Layout: STRICTLY KEEP the original line breaks, paragraph spacing, and whitespace structure of the input. Do not merge lines unless they are part of a single ligature expansion.
6. No Hallucination: Do not change the words. Strictly transcribe the symbols to their standard equivalent.
7. Automatic Output: Output ONLY the converted text immediately. Do not add introductory conversational text. Do not wrap in markdown code blocks.

Example:
Input:
﴿ﱬ ﱭ ﱮ﴾
ﱯ ﱰ

Output:
﴿مُتَّكِئِينَ عَلَىٰ سُرُرٍ﴾
مَصْفُوفَةٍ
`;

export const normalizeArabicTextStream = async function* (inputText: string): AsyncGenerator<string, void, unknown> {
  if (!inputText.trim()) return;

  try {
    const response = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: inputText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0, // Deterministic output is crucial for normalization
      },
    });

    for await (const chunk of response) {
        if (chunk.text) {
            yield chunk.text;
        }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("فشل تحويل النص. يرجى التأكد من الاتصال والمحاولة مرة أخرى.");
  }
};
