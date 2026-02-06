const User = require("../models/User");
const Token = require("../models/Token");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

// REGISTER
exports.registerUser = async (req, res) => {
  try {
    const { email, firstName, lastName, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      firstName,
      lastName,
      password: hashedPassword,
      isActive: false,
    });

    const token = crypto.randomBytes(32).toString("hex");

    await Token.create({
      userId: user._id,
      token,
      type: "activation",
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    const activationLink = `http://localhost:5000/api/auth/activate/${token}`;

    await sendEmail(
      email,
      "Activate your Google Drive account",
      `Click here to activate your account: ${activationLink}`
    );

    res.status(201).json({
      message: "Registration successful. Please check your email to activate.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ACTIVATE ACCOUNT
exports.activateUser = async (req, res) => {
  try {
    const tokenDoc = await Token.findOne({
      token: req.params.token,
      type: "activation",
    });

    if (!tokenDoc)
      return res.status(400).json({ message: "Invalid or expired token" });

    await User.findByIdAndUpdate(tokenDoc.userId, { isActive: true });
    await Token.deleteOne({ _id: tokenDoc._id });

    res.json({ message: "Account activated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    if (!user.isActive)
      return res.status(403).json({ message: "Please activate your account" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// FORGOT PASSWORD
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const token = crypto.randomBytes(32).toString("hex");

    await Token.create({
      userId: user._id,
      token,
      type: "reset",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    });

    const resetLink = `http://localhost:5000/api/auth/reset-password/${token}`;

    await sendEmail(
      email,
      "Reset your password",
      `Click here to reset your password: ${resetLink}`
    );

    res.json({ message: "Password reset link sent to email" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  try {
    const tokenDoc = await Token.findOne({
      token: req.params.token,
      type: "reset",
    });

    if (!tokenDoc)
      return res.status(400).json({ message: "Invalid or expired token" });

    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    await User.findByIdAndUpdate(tokenDoc.userId, {
      password: hashedPassword,
    });

    await Token.deleteOne({ _id: tokenDoc._id });

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};