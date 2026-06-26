import { Router } from "express";
import { analyzeIssue } from "../controllers/issueController.js";

const router = Router();

/**
 * POST /api/issues/analyze
 * Body: { description: string }
 * Returns: AI-structured civic issue report
 */
router.post("/analyze", analyzeIssue);

export default router;
