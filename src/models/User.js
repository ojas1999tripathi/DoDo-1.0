// src/models/User.js
const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  googleId: { type: String, index: true, unique: false, sparse: true },
  email: { type: String, required: true, unique: true },
  name: String,
  avatar: String,
  role: { type: String, enum: ["admin", "user"], default: "user" },
  approved: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);
