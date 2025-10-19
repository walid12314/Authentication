import mongoose from "mongoose";

const featureSchema = new mongoose.Schema({
  icon: { type: String, required: true },
  text: { type: String, required: true },
});

const aboutSchema = new mongoose.Schema(

  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    buttonText: { type: String },
    imageOne: { type: String }, // URL/path
    imageTwo: { type: String }, // URL/path
    features: [featureSchema],
  },
  { timestamps: true }
);

export default mongoose.model("About", aboutSchema);
