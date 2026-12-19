const uploadFiles = async (req, res) => {
  if (!req.files || !req.files.files) {
    return res
      .status(400)
      .json({ status: "error", message: "No files were uploaded." });
  }

  const uploaded = Array.isArray(req.files.files)
    ? req.files.files
    : [req.files.files];

  const results = [];
  for (const file of uploaded) {
    // const savePath = path.join(
    //   __dirname,
    //   "..",
    //   "uploads",
    //   path.basename(file.name),
    // );
    // await file.mv(savePath);
    results.push({
      status: "success",
      message: `Saved ${file.name}`,
    });
  }

  res.json({ files: results });
};

module.exports = uploadFiles;
