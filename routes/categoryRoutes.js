import express from "express";
import { createCategory, getCategories } from "../controllers/categoryController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// only admin can create category
router.post("/", protect, admin, createCategory);

// anyone can get categories
router.get("/", getCategories);

export default router;
