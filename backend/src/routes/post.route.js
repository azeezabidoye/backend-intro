// Import the Router class from the "express" package
import { Router } from "express";

// Import the controller function from the "post.controller.js" file
import {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
} from "../controllers/post.controller.js";

// Create a new router instance for handling post-related routes
const router = Router();

// Define the route for creating a new post
router.route("/create-post").post(createPost);
router.route("/get-all-posts").get(getAllPosts);
router.route("/update-post/:id").patch(updatePost);
router.route("/delete-post/:id").delete(deletePost);

// Export the router instance to be used in other parts of the application
export default router;
