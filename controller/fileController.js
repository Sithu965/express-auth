const path = require("path");

const uploadFiles = async (req, res) => {
  const uploaded = req.files.files;

  const results = [];
  try {
    for (const file of uploaded) {
      const savePath = path.join(
        __dirname,
        "..",
        "uploads",
        path.basename(file.name),
      );
      await file.mv(savePath);
      results.push({
        status: "success",
        message: `Saved ${file.name}`,
      });
    }
  } catch (error) {
    console.error("Error saving files:", error);
    return res
      .status(500)
      .json({ status: "error", message: "Failed to save files" });
  }

  res.json({ files: results });
};

module.exports = uploadFiles;
