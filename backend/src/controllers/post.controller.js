import { Post } from "../models/post.model.js";

const createPost = async (req, res) => {
  try {
    const { name, description, age } = req.body;

    if (!name || !description || !age) {
      return res.status(400).json({ message: "all fields are required" });
    }

    const post = await Post.create({ name, description, age });

    return res.status(201).json({
      message: "post created successfully",
      post,
    });
  } catch (error) {
    console.log("createPost failed", error);
    return res.status(500).json({ message: "internal server error" });
  }
};

export { createPost };
