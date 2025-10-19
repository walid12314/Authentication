import About from "../models/About.js";

// ✅ Get About Content
export const getAboutContent = async (req, res) => {
  try {
    let content = await About.findOne();

    if (!content) {
      return res.status(404).json({ message: "About content not found" });
    }

    res.json(content);
  } catch (error) {
    res.status(500).json(error);
  }
};

// ✅ Update or Create About Content
export const updateAboutContent = async (req, res) => {
  try {
    let content = await About.findOne();

    if (content) {
       content.set(req.body);
      await content.save();
    } else {
      content = new About(req.body);
      await content.save();
    }

    res.json(content);
  } catch (error) {
    res.status(500).json({ message: "Error updating About content", error });
  }
};
