const path = require("path");

const validateFiles = ({
  maxCount = 5,
  maxSizeBytes = 5 * 1024 * 1024, // 5 MB per file
  allowedMimeTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"],
  allowedExtArray = [], // allowed all
} = {}) => {
  return (req, res, next) => {
    const uploaded = req.files?.files;
    if (!uploaded) {
      return res
        .status(400)
        .json({ status: "error", message: "No files uploaded" });
    }
    const files = Array.isArray(uploaded) ? uploaded : [uploaded];
    req.files.files = files;
    if (files.length > maxCount) {
      return res.status(400).json({
        status: "error",
        message: `Too many files. Maximum allowed is ${maxCount}`,
      });
    }
    for (const file of files) {
      if (!allowedMimeTypes.includes(file.mimetype)) {
        return res.status(400).json({
          status: "error",
          message: `Unsupported file type (${file.mimetype}) for "${file.name}"`,
        });
      }
      if (file.size > maxSizeBytes) {
        const maxMB = (maxSizeBytes / (1024 * 1024)).toFixed(1);
        return res.status(413).json({
          status: "error",
          message: `"${file.name}" exceeds the ${maxMB}MB size limit`,
        });
      }
      const ext = path.extname(file.name).toLowerCase();
      if (allowedExtArray.length > 0 && !allowedExtArray.includes(ext)) {
        return res.status(422).json({
          status: "error",
          message: `Unsupported extension for "${file.name}"`,
        });
      }
    }
    next();
  };
};

module.exports = validateFiles;
