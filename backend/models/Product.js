import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: { type:String , required:true },
    description: { type:String , required:true },
    longDescription: { type:String , required:true },
    image: { type:String , required:true },
    slug: { type:String , unique:true },
});

const Product = mongoose.model("Product",productSchema);
export default Product;



