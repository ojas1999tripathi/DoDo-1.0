const express = require("express");
const { getAllUsers, approveUser, rejectUser } = require("../controllers/userController");
const { isAdmin } = require("../middleware/roleMiddleware");
const { isAuthenticated } = require("../middleware/authMiddleware");
const router = express.Router();

router.get("/", isAdmin, getAllUsers);
router.put("/approve/:id", isAdmin, approveUser);
router.delete("/reject/:id", isAdmin, rejectUser);

module.exports = router;