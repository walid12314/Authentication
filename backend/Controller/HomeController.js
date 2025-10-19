import Home from "../models/Home.js";

// Get Home content
export const getHomeContent = async (req, res) => {
  try {
    let content = await Home.findOne();

    if (!content) {
      // No DB record, return fallback
      return res.json(error);
    }

    res.json(content);
  } catch (error) {
    // On DB error, still return fallback
    res.json({message: "this is from controller" ,error });
  }
};

// Update or create Home content
export const updateHomeContent = async (req, res) => {
  try {
    let content = await Home.findOne();

    if (content) {
      Object.assign(content, req.body);
      await content.save();
    } else {
      content = new Home(req.body);
      await content.save();
    }

    res.json(content);
  } catch (error) {
    res.status(500).json({ message: "Error updating Home content", error });
  }
};
