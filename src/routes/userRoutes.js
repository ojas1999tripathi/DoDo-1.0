// src/routes/userRoutes.js
const express = require("express");
const { verifyToken } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");
const User = require("../models/User");
const router = express.Router();

// admin-only: list all users
router.get("/", verifyToken, isAdmin, async (req, res) => {
  const users = await User.find().select("-__v");
  res.json(users);
});

// admin-only: list pending users
router.get("/pending", verifyToken, isAdmin, async (req, res) => {
  const users = await User.find({ approved: false }).select("-__v");
  res.json(users);
});

// list approved users for the app's directory (any logged-in user)
router.get("/approved", verifyToken, async (req, res) => {
  const users = await User.find({ approved: true }).select("-__v");
  res.json(users);
});

// admin-only: approve
router.put("/approve/:id", verifyToken, isAdmin, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
  res.json(user);
});

// admin-only: reject/delete
router.delete("/reject/:id", verifyToken, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
