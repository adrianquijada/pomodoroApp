import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  userName: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  timeLeft: { type: Number, default: 1500 },
  session: { type: Number, default: 0 },
});

export const User = mongoose.model("User", userSchema);
