
import express from "express";
import { registerUser, loginUser, getMe } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// GET ME (protected)
router.get("/me", authMiddleware, getMe);

export default router;
