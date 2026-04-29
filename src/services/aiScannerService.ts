import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface ScannerInput {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  goal: string;
  experience: string;
  healthNotes?: string;
  photos: {
    front: string; // Base64
    left: string;
    right: string;
    back: string;
  };
}

export async function analyzeBody(input: ScannerInput) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
    Analyze these 4 body photos (Front, Left, Right, Back) and the provided metadata to create a professional fitness assessment report.
    
    METADATA:
    - Name: ${input.name}
    - Age: ${input.age}
    - Gender: ${input.gender}
    - Height: ${input.height}cm
    - Weight: ${input.weight}kg
    - Goal: ${input.goal}
    - Experience: ${input.experience}
    - Health Notes: ${input.healthNotes || 'None'}
    
    INSTRUCTIONS:
    1. Act as a professional fitness trainer and body analyst.
    2. Be encouraging and professional.
    3. IMPORTANT: DO NOT give medical diagnosis. Use approximate language (e.g., "suggests", "appears to be", "approximate").
    4. Follow the specific safety rules:
       - If the user is a beginner, warn against overtraining.
       - If they have health notes (like back pain), suggest specific cautions.
    
    OUTPUT FORMAT (JSON):
    {
      "summary": "Short 2-3 sentence overview of condition and focus",
      "strengths": ["list", "of", "strengths"],
      "weaknesses": ["areas", "to", "improve"],
      "bodyType": "Skinny / Normal / Overweight / Muscular / Skinny-fat",
      "posture": "Short notes on posture balance",
      "whatNotToDo": ["List of exercises/habits to avoid based on their type/health"],
      "whatToDo": ["Key focus areas and recommendations"],
      "nutrition": "Clear nutrition advice matching their goal and body type",
      "workoutPlan": "Beginner-friendly workout advice (days per week, types of exercises)",
      "trainerConclusion": "Final encouraging conclusion and recommended focus"
    }
    
    Return ONLY valid JSON.
  `;

  // Convert base64 strings to parts
  const photoParts = await Promise.all([
    base64ToPart(input.photos.front, "front_view.jpg"),
    base64ToPart(input.photos.left, "left_view.jpg"),
    base64ToPart(input.photos.right, "right_view.jpg"),
    base64ToPart(input.photos.back, "back_view.jpg"),
  ]);

  try {
    const result = await model.generateContent([prompt, ...photoParts]);
    const response = await result.response;
    const text = response.text();
    
    // Clean up JSON response if necessary (Gemini sometimes adds markdown blocks)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse AI response: " + text);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw error;
  }
}

async function base64ToPart(base64: string, filename: string) {
  // Remove data:image/...;base64, prefix if present
  const base64Data = base64.split(",")[1] || base64;
  return {
    inlineData: {
      data: base64Data,
      mimeType: "image/jpeg",
    },
  };
}
