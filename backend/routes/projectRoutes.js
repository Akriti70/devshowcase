
import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route - anyone can view all projects
router.get("/", getProjects);

// Protected route - only logged-in users can create projects
router.post("/", authMiddleware, createProject);

// Protected route - only logged-in users can update/delete
router
  .route("/:id")
  .get(getProjectById)
  .put(authMiddleware, updateProject)
  .delete(authMiddleware, deleteProject);

export default router;
