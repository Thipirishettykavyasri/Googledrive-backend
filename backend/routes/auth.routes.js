const express = require("express");
const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register user (dummy for now)
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // basic validation
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    res.status(201).json({
      message: "User registered successfully",
      user: { name, email },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

/**
 * @route   POST /api/auth/login
 * @desc    Login user (dummy for now)
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    res.status(200).json({
      message: "Login successful",
      token: "dummy-jwt-token",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
});

module.exports = router;
