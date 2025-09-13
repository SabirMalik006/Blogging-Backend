import express from "express";
import { addComment, getComments, deleteComment } from "../controllers/commentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/:blogId")
  .get(getComments)       // Public
  .post(protect, addComment); // Private

router.route("/delete/:id")
  .delete(protect, deleteComment);

export default router;
