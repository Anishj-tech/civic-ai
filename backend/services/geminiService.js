import { GoogleGenerativeAI } from "@google/generative-ai";

const buildPrompt = (description) => `
You are a civic infrastructure analyst AI for the CivicAI platform.

A citizen has reported the following issue:
"${description}"

Analyze this civic issue and respond ONLY with a valid JSON object — no markdown, no backticks, no explanation.

The JSON must follow this exact schema:
{
  "issueType": "Short category name (e.g. Road Damage, Water Leakage, Garbage Dump, Streetlight Failure, etc.)",
  "severity": "One of: Low | Medium | High | Critical",
  "riskScore": "A number from 1.0 to 10.0 as a string (e.g. '8.5')",
  "authority": "Name of the government department or agency responsible for fixing this issue",
  "description": "A clear 2-3 sentence professional summary of the issue and its impact on citizens",
  "recommendedAction": "A concise action the authority should take, including urgency (e.g. 'Repair within 48 hours')"
}

Rules:
- Output ONLY the JSON. No extra text before or after.
- riskScore must reflect real-world danger: Critical issues (flooding, collapsed roads) score 8-10.
- authority must be realistic for an Indian municipal/government context.
- severity and riskScore must be consistent with each other.
`;

const REQUIRED_KEYS = [
  "issueType",
  "severity",
  "riskScore",
  "authority",
  "description",
  "recommendedAction",
];

const parseGeminiResponse = (rawText) => {
  const cleaned = rawText
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(
      "Gemini returned a non-JSON response. Raw: " + rawText.slice(0, 200),
    );
  }

  const missing = REQUIRED_KEYS.filter((k) => !(k in parsed));
  if (missing.length > 0) {
    throw new Error(`Gemini response is missing fields: ${missing.join(", ")}`);
  }

  return {
    issueType: String(parsed.issueType),
    severity: String(parsed.severity),
    riskScore: String(parsed.riskScore),
    authority: String(parsed.authority),
    description: String(parsed.description),
    recommendedAction: String(parsed.recommendedAction),
  };
};

export const analyzeIssueWithGemini = async (description) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set in environment variables.");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      temperature: 0.2,
      topP: 0.8,
      maxOutputTokens: 1024,
    },
  });

  const prompt = buildPrompt(description);

  let result;
  try {
    result = await model.generateContent(prompt);
  } catch (error) {
    const message = error?.message || "Unknown Gemini API error";
    console.error("[GeminiService] API call failed:", message);
    throw new Error(`Gemini API request failed: ${message}`);
  }

  const rawText = result?.response?.text();

  if (!rawText) {
    throw new Error("Gemini returned an empty response.");
  }

  console.log("[GeminiService] Raw response received, parsing...");

  const structured = parseGeminiResponse(rawText);

  console.log("[GeminiService] Parsed successfully:", structured.issueType);

  return structured;
};
