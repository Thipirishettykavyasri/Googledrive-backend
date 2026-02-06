const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");


const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");
const File = require("../models/File");

/* =========================
   UPLOAD FILE (PROTECTED)
========================= */
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const file = await File.create({
        userId: req.user._id,
        originalName: req.file.originalname,
        filename: req.file.filename,
        path: req.file.path,
        size: req.file.size,
      });

      res.status(201).json({
        message: "File uploaded successfully",
        file,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* =========================
   LIST MY FILES (My Drive)
========================= */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const files = await File.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      count: files.length,
      files,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* =========================
   DOWNLOAD FILE (PROTECTED)
========================= */
router.get("/:id/download", authMiddleware, async (req, res) => {
  try {
    const file = await File.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    const filePath = path.resolve(file.path);

    res.download(filePath, file.originalName);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* =========================
   DELETE FILE (PROTECTED)
========================= */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    // check ownership
    if (file.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    // delete file from disk
    const filePath = path.join(__dirname, "..", file.path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // delete from DB
    await file.deleteOne();

    res.json({ message: "File deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
