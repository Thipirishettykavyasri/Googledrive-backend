const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const fileRoutes = require("./routes/file.routes");

dotenv.config();

const app = express();

/* ------------------ Middleware ------------------ */
app.use(cors());
app.use(express.json());

/* ------------------ Database ------------------ */
connectDB();

/* ------------------ Routes ------------------ */
app.use("/api/auth", authRoutes);
app.use("/api/files", fileRoutes);

/* ------------------ Static Files ------------------ */
// Allows access to uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ------------------ Health Check ------------------ */
app.get("/", (req, res) => {
  res.send("Google Drive Backend API is running 🚀");
});

/* ------------------ Server ------------------ */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
