import mongoose from "mongoose";

const homeSchema = new mongoose.Schema(
  {
    subtitle: { type: String, required: true },  // "Helping Business"
    title: { type: String, required: true },     // "Through Technology"
    description: { type: String, required: true },
    buttonText: { type: String, default: "Read More" },
    buttonLink: { type: String, default: "#" },
    heroImage: { type: String }, // URL/path of brain.svg or upload later
  },
  { timestamps: true }
);

export default mongoose.model("Home", homeSchema);
