import mongoose, { Schema } from "mongoose";

const postSchema = new Schema({
  name: {
    type: String,
    trim: true,
    required: true,
  },
  description: {
    type: String,
    trim: true,
    required: true,
  },
  age: {
    type: Number,
    required: true,
    min: 1,
    max: 150,
  },
});

export const Post = mongoose.model("Post", postSchema);
