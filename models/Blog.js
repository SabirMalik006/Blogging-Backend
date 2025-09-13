import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
    {
      title: { type: String, required: true },
      description: { type: String },
      content: { type: String, required: true },
      image: { type: String },
      author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      ratings: [
        {
          user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
          value: { type: Number, min: 1, max: 5 },
        },
      ],
      categories: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Category",
        }
      ],
      
    },
    { timestamps: true }
  );

  const Blog = mongoose.model("Blog", blogSchema);
  export default Blog;
    