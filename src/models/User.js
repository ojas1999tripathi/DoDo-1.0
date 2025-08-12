// src/models/User.js
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  googleId: { type: String, index: true, sparse: true },
  email: { type: String, required: true, unique: true },
  name: { type: String },
  avatar: { type: String },
  role: { type: String, enum: ["admin", "user"], default: "user" },
  approved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);
