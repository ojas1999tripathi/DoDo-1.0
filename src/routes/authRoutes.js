const express = require("express");
const passport = require("passport");
const { loginSuccess, logout } = require("../controllers/authController");
const router = express.Router();

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("/dashboard"); // after login
  }
);

// Optionally: GET /api/auth/me
router.get("/me", (req, res) => {
  if (!req.user) return res.status(401).json({ message: "Not logged in" });
  res.json(req.user);
});

router.get("/logout", logout);

module.exports = router;