import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  longDescription: { type: String },
  bannerImage: { type: String },
  icon: { type: String }, 
  slug: { type: String, unique: true },
});

const Service = mongoose.model("Service", serviceSchema);
export default Service;
