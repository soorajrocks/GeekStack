const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

router.post("/file", upload.single("file"), (req, res) => {
  try {
    const fileUrl = `http://localhost:5000/${req.file.path.replace(/\\/g, "/")}`;
    res.json({
      success: true,
      fileUrl,
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
});

module.exports = router;