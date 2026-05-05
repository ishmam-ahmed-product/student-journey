import { GoogleGenAI } from "@google/genai";
import { StudentResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export async function analyzeResults(result: StudentResult) {
  const prompt = `
    As an academic advisor, analyze these student results and provide professional, encouraging feedback.
    
    Student Performance for ${result.semester}:
    GPA: ${result.gpa}
    Subjects:
    ${result.subjects.map(s => `- ${s.name}: ${s.grade} (Score: ${s.score}%)`).join('\n')}
    
    Provide:
    1. A summary of overall performance.
    2. Strengths (subjects where they performed well).
    3. Areas for improvement.
    4. Actionable study tips for the next term.
    
    Keep the tone scholarly, encouraging, and concise. Format as Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Unable to generate analysis at this time.";
  }
}
