import { analyzeIssueWithGemini } from "../services/geminiService.js";

/**
 * POST /api/issues/analyze
 * Validates the request body, delegates to Gemini service,
 * and returns a structured civic issue report.
 */
export const analyzeIssue = async (req, res, next) => {
  try {
    const { description } = req.body;

    // ── Input Validation ────────────────────────────────────────────────────
    if (!description || typeof description !== "string") {
      return res.status(400).json({
        success: false,
        error: "Field 'description' is required and must be a string.",
      });
    }

    const trimmed = description.trim();

    if (trimmed.length < 10) {
      return res.status(400).json({
        success: false,
        error:
          "Description is too short. Please provide at least 10 characters.",
      });
    }

    if (trimmed.length > 2000) {
      return res.status(400).json({
        success: false,
        error: "Description exceeds the 2000-character limit.",
      });
    }

    // ── Service Call ────────────────────────────────────────────────────────
    const analysisResult = await analyzeIssueWithGemini(trimmed);

    return res.status(200).json({
      success: true,
      data: analysisResult,
    });
  } catch (error) {
    // Forward to global error handler
    next(error);
  }
};
