const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// Admin credentials must come from the environment.
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS;
const JWT_SECRET = process.env.JWT_SECRET;

// POST /api/auth/login
router.post("/login", (req, res) => {
  if (!ADMIN_PASS || !JWT_SECRET) {
    return res
      .status(500)
      .json({ error: "Server auth configuration is incomplete" });
  }

  const { username, password } = req.body;

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "1d" });
    return res.json({ token });
  }

  res.status(401).json({ error: "Invalid credentials" });
});

module.exports = router;
