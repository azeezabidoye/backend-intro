// Import the express module from "express";
import express from "express";

// Import the routes in to Express application
import userRoutes from "./routes/user.route.js";

// Create an instance of the express application
const app = express();

// Setup middleware to parse incoming JSON requests
app.use(express.json());

// Use the imported user routes for handling requests to "/api/v1/users"
app.use("/api/v1/users", userRoutes);

// example route: http://localhost:5001/api/v1/users/register

// Export the express application instance to be used in other parts of the application
export default app;
