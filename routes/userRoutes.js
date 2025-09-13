import express from "express";
import { getUsers, getUserProfile, updateUserProfile, deleteUser , addFavorite, removeFavorite} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(protect, getUsers); // Admin only

router.route("/:id")
  .get(getUserProfile) // Public
  .put(protect, updateUserProfile) // User/Admin
  .delete(protect, deleteUser); // User/Admin
router.route("/:id/favorites").post(protect, addFavorite);
router.route("/:id/favorites/:blogId").delete(protect, removeFavorite);

export default router;
