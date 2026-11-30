// Import the Router class from the "express" package
import { Router } from "express";

// Import the controller function for user registration from the "user.controller.js" file
import { registerUser } from "../controllers/user.controller.js";

// Create a new router instance for handling user-related routes
const router = Router();

// Define the route for user registration
// router.post("/register", registerUser);
router.route("/register").post(registerUser);

// Export the router instance to be used in other parts of the application
export default router;
