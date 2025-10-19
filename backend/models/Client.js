import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true },
    description: { type: String },
    buttonText:  { type: String },
    buttonLink:  { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Client", ClientSchema);
