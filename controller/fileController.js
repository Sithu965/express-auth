const uploadFiles = async (req, res) => {
  const uploaded = req.files.files;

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
