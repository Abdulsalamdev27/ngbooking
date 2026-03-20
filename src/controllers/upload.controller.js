
export const uploadImage = (req, res) => {
  try {
    return res.status(200).json({
      url: req.file.path,
    });
  } catch (error) {
    return res.status(500).json({ message: "Upload failed" });
  }
};