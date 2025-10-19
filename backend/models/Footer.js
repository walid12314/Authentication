import mongoose from "mongoose";

const footerSchema = new mongoose.Schema({
  description: String,
  services: [String],
  quickLinks: [String],
  office: {
    address: String,
    phone: String,
    email: String,
  },
  socials: [String],
  copyright: String,
  logo: String      
});

export default mongoose.model("Footer", footerSchema);
