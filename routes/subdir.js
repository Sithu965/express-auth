const express = require("express");
const router = express.Router();
const path = require("path");
const fileUpload = require("express-fileupload");
const uploadFiles = require("../controller/fileController");
const validateFiles = require("../middleware/fileVerification");

router.get("^/$|/index(.html)?", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "views", "subdir", "index.html"));
});

router.get("/file-upload(.html)?", (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "views", "subdir", "file-upload.html"),
  );
});

router.post(
  "/upload",
  fileUpload({ createParentPath: true }),
  validateFiles(),
  uploadFiles,
);

module.exports = router;
