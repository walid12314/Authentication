import Product from "../models/Product.js";

export const getAllproducts = async(req , res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
    res.status(500).json({ message: "Error fetching services", error });
    }
};
export const getProductbySlug = async (req,res) => {
    try {
        const products = await Product.findOne({ slug: req.params.slug });
        if (!products) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(products);
    } catch (error) {
            res.status(500).json({ message: error.message });
    }
};

export const addProducts = async(req,res) => {
    try {
        const { title , description ,longDescription,image,slug } = req.body;
        const newProduct = new Product({title,description,longDescription,image,slug});
        await newProduct.save();
        res.status(201).json(newProduct);

    } catch (error) {
        res.status(500).json({ message: "Error adding service", error });

    }
};

export const updateProduct = async(req,res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

    const products = await Product.findByIdAndUpdate(id,updates, { new:true});
    res.json(products);

    } catch (error) {
    res.status(500).json({ message: "Error updating service", error });
    }
};

export const deleteProduct = async(req,res) => {
    try {
        const {id} = req.params;
        await Product.findByIdAndDelete(id);
        res.json({ message: "Service deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: "Error deleting service", error });

    }
};

