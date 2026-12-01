// Import the Router class from the "express" package
import { Router } from "express";

// Import the controller function from the "user.controller.js" file
import { loginUser, registerUser } from "../controllers/user.controller.js";

// Create a new router instance for handling user-related routes
const router = Router();

// Define the route for user registration, login
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

// Export the router instance to be used in other parts of the application
export default router;
