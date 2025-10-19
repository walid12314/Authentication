import Service from "../models/Service.js";

// ✅ Get all services
export const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json(services);
    
  } catch (error) {
    res.status(500).json({ message: "Error fetching services", error });
  }
};

export const getServiceBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug });
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Add service
export const addService = async (req, res) => {
  try {
    const { title, description, slug, icon, longDescription, bannerImage } = req.body;

    const newService = new Service({ title, description, slug, icon,longDescription, bannerImage });
    await newService.save();

    res.status(201).json(newService);
  } catch (error) {
    res.status(500).json({ message: "Error adding service", error });
  }
};

// ✅ Update service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const service = await Service.findByIdAndUpdate(id, updates, { new: true });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: "Error updating service", error });
  }
};

// ✅ Delete service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    await Service.findByIdAndDelete(id);
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting service", error });
  }
};
