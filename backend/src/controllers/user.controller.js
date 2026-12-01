// Import the User model from the "user.model.js" file
import { User } from "../models/user.model.js";

/* REGISTER USER */
// Define a controller function to handle user registration
const registerUser = async (req, res) => {
  try {
    // Extract user data from the request body
    const { username, email, password } = req.body;

    // Basic validation to check if all required fields are provided
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if a user with the same email already exists in the database
    const existingUser = await User.findOne({ email: email.toLowerCase() });

    // If a user with the same email exists, return an error
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    // Save the new user to the database
    const user = await User.create({
      username,
      email: email.toLowerCase(),
      password,
      loggedIn: false, // Set the loggedIn field to false by default
    });

    // Send a success response
    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error registering user", error: error.message });
  }
};

/* LOGIN USER */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation to check if both email and password are provided
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Find the user by email in the database
    const user = await User.findOne({ email: email.toLowerCase() });

    // If the user is not found, return an error
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if user is already logged in
    if (!user.loggedIn) {
      return res.status(400).json({ message: "User is already logged in" });
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = await user.comparePassword(password);

    // If the password is invalid, return an error
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Update the loggedIn field to true for the user
    user.loggedIn = true;

    // Send a success response
    res.status(200).json({
      message: "User logged in successfully",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        loggedIn: user.loggedIn,
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error logging in user", error: error.message });
  }
};

// Export functions and variables to be used in other parts of the application
export { registerUser, loginUser };
