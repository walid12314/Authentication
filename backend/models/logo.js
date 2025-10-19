import mongoose from "mongoose";

const LogoSchema = new mongoose.Schema(
  
    { logoUrl: { type: String, required: true } },
    { timestamps: true }                  

);

export default mongoose.model("Logo", LogoSchema);
