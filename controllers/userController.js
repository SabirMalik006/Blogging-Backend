import User from "../models/User.js";
import bcrypt from "bcryptjs";

// @desc    Get all users (admin only)
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get user profile
// @route   GET /api/users/:id
// @access  Public
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private (User himself or Admin)
export const updateUserProfile = async (req, res) => {
  try {
    if (req.user._id.toString() !== req.params.id && req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin or User himself
export const deleteUser = async (req, res) => {
  try {
    if (req.user._id.toString() !== req.params.id && req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.deleteOne();
    res.json({ message: "User removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const addFavorite = async (req, res) => {
    try {
      if (req.user._id.toString() !== req.params.id) {
        return res.status(401).json({ message: "Not authorized" });
      }
  
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: "User not found" });
  
      const blogId = req.body.blogId;
  
      if (user.favorites.includes(blogId)) {
        return res.status(400).json({ message: "Already in favorites" });
      }
  
      user.favorites.push(blogId);
      await user.save();
  
      res.json({ message: "Blog added to favorites", favorites: user.favorites });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
  
  // @desc    Remove blog from favorites
  // @route   DELETE /api/users/:id/favorites/:blogId
  // @access  Private (user himself)
  export const removeFavorite = async (req, res) => {
    try {
      if (req.user._id.toString() !== req.params.id) {
        return res.status(401).json({ message: "Not authorized" });
      }
  
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: "User not found" });
  
      user.favorites = user.favorites.filter(
        (fav) => fav.toString() !== req.params.blogId
      );
  
      await user.save();
      res.json({ message: "Blog removed from favorites", favorites: user.favorites });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };