const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  googleId: { type: String, required: true },
  email: { type: String, required: true },
  name: String,
  avatar: String,
  role: { type: String, enum: ["admin", "user"], default: "user" },
  approved: { type: Boolean, default: false },
});

module.exports = mongoose.model("User", UserSchema);