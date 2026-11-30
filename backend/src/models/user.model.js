// Import Mongoose module & Schema constructor from the "mongoose" package
import mongoose, { Schema } from "mongoose";

// Import the bcryptjs package for password hashing
import bcrypt from "bcrypt";

// Define the User schema with fields for name, email, and password
const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 1,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 5,
      maxlength: 50,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 50,
      loggedIn: false, // Add a loggedIn field to track the user's login status
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  },
);

// Pre-save middleware to hash the password before saving the user document
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    console.error("Error hashing password:", error);
  }
});

// Method to compare the provided password with the hashed password in the database
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Create and export the User model based on the defined schema
export const User = mongoose.model("User", userSchema);
