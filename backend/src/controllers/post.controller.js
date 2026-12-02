// Import the Post model from the "post.model.js" file
import { Post } from "../models/post.model.js";

/* CREATE POST */
const createPost = async (req, res) => {
  try {
    // Extract the name, description, and age from the request body
    const { name, description, age } = req.body;

    // Basic validation to check if all required fields are provided
    if (!name || !description || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create a new post using the Post model and save it to the database
    const post = await Post.create({ name, description, age });

    // Send a success response with the created post
    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};
