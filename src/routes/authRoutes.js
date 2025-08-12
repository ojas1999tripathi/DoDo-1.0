// src/routes/authRoutes.js
const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// start google auth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// callback
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: process.env.CLIENT_URL || "/" }),
  (req, res) => {
    // At this point req.user is the mongoose user
    const token = jwt.sign(
      { id: req.user._id, role: req.user.role, approved: req.user.approved, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Redirect to frontend with token (frontend should handle /auth/success route)
    const redirectUrl = `${process.env.CLIENT_URL || "http://localhost:3000"}/auth/success?token=${token}`;
    res.redirect(redirectUrl);
  }
);

// logout (clears passport session cookie if present)
router.get("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) console.error("logout error:", err);
    // also instruct frontend to clear token
    res.redirect(process.env.CLIENT_URL || "/");
  });
});

// get current user based on token in Authorization header (Bearer)
router.get("/me", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(200).json({ user: null });
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const u = await User.findById(payload.id).select("-__v");
    return res.json({ user: u });
  } catch (err) {
    return res.status(401).json({ user: null });
  }
});

module.exports = router;
