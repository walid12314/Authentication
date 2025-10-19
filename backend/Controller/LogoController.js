import ClientLogo from "../models/logo.js";

export const createLogo = async (req, res) => {
  try {
    const { logoUrl } = req.body;
    if (!logoUrl) return res.status(400).json({ message: "logoUrl is required" });

    const doc = await ClientLogo.create({ logoUrl });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getLogos = async (_req, res) => {
  const all = await ClientLogo.find();
  res.json(all);
};

export const deleteLogo = async (req, res) => {
  await ClientLogo.findByIdAndDelete(req.params.id);
  res.json({ message: "Logo deleted" });
};