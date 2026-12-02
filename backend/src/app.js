// Import the express module from "express";
import express from "express";

// Import the routes in to Express application
import userRoutes from "./routes/user.route.js";
import postRoutes from "./routes/post.route.js";

// Create an instance of the express application
const app = express();

// Setup middleware to parse incoming JSON requests
app.use(express.json());

// Define how the application should handle requests to specific routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/posts", postRoutes);

// example route: http://localhost:5001/api/v1/users/register

// Export the express application instance to be used in other parts of the application
export default app;
