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

const getAllPosts = async (req, res) => {
  try {
    // Fetch all posts from the database using the Post model
    const posts = await Post.find();

    // Send a success response with the retrieved posts
    res.status(200).json({ message: "Posts retrieved successfully", posts });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    // Extract the post ID from the request parameters
    const { id } = req.params;

    // Extract the updated fields from the request body
    const { name, description, age } = req.body;

    // Basic validation to check if all required fields are provided
    if (!name || !description || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Find the post by ID and update it with the new data
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { name, description, age },
      { returnDocument: "after" }, // Return the updated document
    );
    // If the post is not found, return a 404 error
    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Send a success response with the updated post
    res.status(200).json({ message: "Post updated successfully", updatedPost });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    // Extract the post ID from the request parameters
    const { id } = req.params;

    // Find the post by ID and delete it from the database
    const deletedPost = await Post.findByIdAndDelete(id);

    // If the post is not found, return a 404 error
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Send a success response indicating that the post was deleted
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export { createPost, getAllPosts, updatePost, deletePost };
