import Footer from "../models/Footer.js";

export const getFooter = async (_req, res) => {
  try {
    let footer = await Footer.findOne();
    if (!footer) {
      footer = await Footer.create({
        description: "",
        services: [],
        quickLinks: [],
        office: {
          address: "",
          phone: "",
          email: "",
        },
        socials: [],
        copyright: "",
        logo: "",
      });
    }

    res.status(200).json(footer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addFooter = async (req, res) => {
  try {
    const {
      description = "",
      services = [],
      quickLinks = [],
      office = { address: "", phone: "", email: "" },
      socials = [],
      copyright = "",
      logo = "",
    } = req.body;

    const footer = await Footer.create({
      description,
      services,
      quickLinks,
      office,
      socials,
      copyright,
      logo,
    });

    res.status(201).json(footer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateFooter = async (req, res) => {
  try {
    const {
      description = "",
      services = [],
      quickLinks = [],
      office = { address: "", phone: "", email: "" },
      socials = [],
      copyright = "",
      logo = "",
    } = req.body;

    const footer = await Footer.findOneAndUpdate(
      {},
      { description, services, quickLinks, office, socials, copyright, logo },
      { new: true, upsert: true }
    );

    res.status(200).json(footer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
