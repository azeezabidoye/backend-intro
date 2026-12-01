// Import the Mongoose module and the Schema constructor from the "mongoose" package
import mongoose, { Schema } from "mongoose";

// Create a new schema for the Post model with fields for name, description, and age
const postSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 50,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 50,
    },
    age: {
      type: Number,
      required: true,
      min: 1,
      max: 150,
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  },
);

// Create and export the Post model based on the defined schema
export const Post = mongoose.model("Post", postSchema);
