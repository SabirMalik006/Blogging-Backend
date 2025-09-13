import Blog from "../models/Blog.js";

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private
export const createBlog = async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const blog = await Blog.create({
      title,
      content,
      tags,
      author: req.user._id, // middleware se user ayega
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email");
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get single blog
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name email");
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private (Author or Admin)
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.tags = req.body.tags || blog.tags;

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private (Author or Admin)
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(401).json({ message: "Not authorized" });
    }

    await blog.deleteOne();
    res.json({ message: "Blog removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Rate a blog
// @route   POST /api/blogs/:id/rate
// @access  Private
export const rateBlog = async (req, res) => {
    try {
      const blog = await Blog.findById(req.params.id);
      if (!blog) return res.status(404).json({ message: "Blog not found" });
  
      const { value } = req.body;
  
      if (value < 1 || value > 5) {
        return res.status(400).json({ message: "Rating must be 1–5" });
      }
  
      const existingRating = blog.ratings.find(
        (r) => r.user.toString() === req.user._id.toString()
      );
  
      if (existingRating) {
        existingRating.value = value; // Update rating
      } else {
        blog.ratings.push({ user: req.user._id, value });
      }
  
      await blog.save();
  
      const avgRating =
        blog.ratings.reduce((acc, r) => acc + r.value, 0) / blog.ratings.length;
  
      res.json({ message: "Rating saved", avgRating, ratings: blog.ratings });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
  