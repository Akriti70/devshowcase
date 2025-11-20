import express from "express";
import { createComment, getCommentsByProject } from "../controllers/commentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// POST comment (requires login)
router.post("/", authMiddleware, createComment);

// GET comments for a project (public)
router.get("/project/:id", getCommentsByProject);

export default router;
