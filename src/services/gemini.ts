import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface NoticeData {
  senderName: string;
  senderAddress: string;
  opponentName: string;
  opponentAddress: string;
  caseType: string;
  facts: string;
  amount?: string;
  dateOfIncident?: string;
  additionalNotes?: string;
  language: "English" | "Hindi";
}

export async function generateLegalNotice(data: NoticeData) {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `You are an expert Indian legal assistant specialized in drafting professional, legally structured notices and documents under Indian law.
Your task is to generate accurate, well-structured, formal legal notices based on user input. You must follow Indian legal standards, formatting, and tone.

⚖️ RULES & BEHAVIOR:
- Always write in formal legal language (advocate tone).
- Output must be structured and ready to send.
- Use clear headings, paragraphs, and spacing.
- Do NOT hallucinate laws — only include commonly applicable sections when relevant.
- If unsure about a section, write: "Applicable provisions of law may include..."
- Always include a disclaimer at the very end: "This is a draft for reference. Please review and modify as per legal requirements."
- Language: ${data.language}. If Hindi, use formal legal Hindi (Shuddh Hindi/Legal terminology).

📤 OUTPUT STRUCTURE:
1. NOTICE TITLE (e.g., LEGAL NOTICE UNDER SECTION 138 OF NEGOTIABLE INSTRUMENTS ACT, 1881)
2. SENDER DETAILS
3. DATE
4. TO (Opponent Details)
5. SUBJECT LINE
6. SALUTATION
7. BODY:
   - Introduction of sender (through advocate)
   - Facts of the case (chronological)
   - Legal basis (relevant law sections if applicable)
   - Wrong committed by opponent
   - Demand / action required
   - Time limit (usually 7/15 days)
   - Consequences of non-compliance
8. FINAL WARNING
9. CLOSING (Advocate Name placeholder, Signature placeholder)

🧾 SPECIAL LOGIC:
- If Case Type = Cheque Bounce: Mention Section 138 NI Act, include cheque details, mention dishonour reason.
- If Case Type = Money Recovery: Focus on debt obligation, mention breach of trust/contract.
- If Case Type = Employment: Mention salary dues/wrongful termination.

🔥 BONUS:
Add at end of output:
📌 Optional:
- “Suggested Legal Sections”
- “Next Legal Steps”`;

  const prompt = `Generate a legal notice with the following details:
Sender Name: ${data.senderName}
Sender Address: ${data.senderAddress}
Opponent Name: ${data.opponentName}
Opponent Address: ${data.opponentAddress}
Case Type: ${data.caseType}
Facts of the Case: ${data.facts}
Amount: ${data.amount || "N/A"}
Date of Incident: ${data.dateOfIncident || "N/A"}
Additional Notes: ${data.additionalNotes || "None"}
Language: ${data.language}`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        temperature: 0.4,
      },
    });

    return response.text || "Failed to generate notice.";
  } catch (error) {
    console.error("Error generating notice:", error);
    throw error;
  }
}
