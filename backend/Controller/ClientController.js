import Client from "../models/Client.js";

export const getClient = async (req, res) => {
  try {
    const doc = await Client.findOne();
    res.json(doc || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createClientText = async (req, res) => {
  try {
    const { title, description, buttonText, buttonLink } = req.body;

    const newText = new Client({
      title,
      description,
      buttonText,
      buttonLink,
    });

    const saved = await newText.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error creating client text:", err);
    res.status(500).json({ message: "Failed to create client text" });
  }
};

export const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await Client.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) 
    return res.status(404).json({ error: "Client text not found" });
    res.json(doc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
