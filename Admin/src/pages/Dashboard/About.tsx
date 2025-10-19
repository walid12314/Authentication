import { useEffect, useState, ChangeEvent } from "react";
import api from "../../api";
import Spinner from "../../components/common/Loader.js";
import Input from "../../components/form/input/InputField.js";
import TextArea from "../../components/form/input/TextArea.js";
import FileInput from "../../components/form/input/FileInput.js";

type Feature = {
  icon: string;
  text: string;
};

type AboutData = {
  title: string;
  description: string;
  buttonText: string;
  imageOne: string;
  imageTwo: string;
  features: Feature[];
};

const About = () => {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [aboutData, setAboutData] = useState<AboutData>({
    title: "",
    description: "",
    buttonText: "",
    imageOne: "",
    imageTwo: "",
    features: [{ icon: "", text: "" }],
  });

  // ✅ Fetch about data on mount
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get("/about");
        setAboutData(res.data);
      } catch (err) {
        console.error("Failed to fetch About data:", err);
        setMessage({ type: "error", text: "Failed to load content" });
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // ✅ Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAboutData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ File Upload handler
  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>, field: keyof AboutData) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formDataObj = new FormData();
    formDataObj.append("file", file);

    try {
      const res = await api.post("/uploads", formDataObj, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setAboutData((prev) => ({ ...prev, [field]: res.data.filePath }));
      setMessage({ type: "success", text: `${field} uploaded successfully!` });
    } catch (err) {
      console.error("Upload failed:", err);
      setMessage({ type: "error", text: "Failed to upload file" });
    }
  };

  // ✅ Feature handlers
  const handleFeatureTextChange = (index: number, value: string) => {
    const updated = [...aboutData.features];
    updated[index].text = value;
    setAboutData((prev) => ({ ...prev, features: updated }));
  };

  const addFeature = () => {
    setAboutData((prev) => ({
      ...prev,
      features: [...prev.features, { icon: "", text: "" }],
    }));
  };

  const removeFeature = (index: number) => {
    setAboutData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }));
  };

  // ✅ Save data
  const handleSave = async () => {
    try {
      const res = await api.post("/about", aboutData);
      setAboutData(res.data);
      setMessage({ type: "success", text: "About content updated successfully!" });
    } catch (err) {
      console.error("Save failed:", err);
      setMessage({ type: "error", text: "Failed to update About content" });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl mx-auto shadow max-w-4xl">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        Edit About Page Content
      </h2>

      {/* ✅ Alert Messages */}
      {message && (
        <div
          className={`mb-4 rounded-lg p-3 text-sm font-medium ${
            message.type === "success"
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* ✅ Form Grid */}
      <div className="grid gap-5">
        {/* Title */}
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">
            Title
          </label>
          <Input
            name="title"
            value={aboutData.title}
            onChange={handleChange}
            placeholder="Enter title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">
            Description
          </label>
          <TextArea
            rows={4}
            value={aboutData.description}
            onChange={(value) =>
              setAboutData((prev) => ({ ...prev, description: value }))
            }
            placeholder="Write a short description..."
          />
        </div>

        {/* Button Text */}
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">
            Button Text
          </label>
          <Input
            name="buttonText"
            value={aboutData.buttonText}
            onChange={handleChange}
            placeholder="Enter button label"
          />
        </div>

        {/* Images */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
            Images
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {(["imageOne", "imageTwo"] as (keyof AboutData)[]).map((field) => (
              <div key={field} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <label className="mb-2 block text-base font-medium text-dark dark:text-white capitalize">
                  {field}
                </label>
                <FileInput onChange={(e) => handleFileUpload(e, field)} />
                {aboutData[field] && (
                  <img
                    src={`http://localhost:5000${aboutData[field]}`}
                    alt={field}
                    className="mt-3 w-full h-40 object-cover rounded-lg border"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Features
          </h3>
          {aboutData.features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 mb-3 bg-white dark:bg-gray-900 p-3 rounded-lg shadow-sm"
            >
              <Input
                name={`feature-${index}`}
                value={feature.text}
                onChange={(e) => handleFeatureTextChange(index, e.target.value)}
                placeholder="Feature text"
              />
              <button
                onClick={() => removeFeature(index)}
                className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            onClick={addFeature}
            className="px-4 py-2 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition"
          >
            + Add Feature
          </button>
        </div>

        {/* Save Button */}
        <div className="text-center mt-6">
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white font-semibold rounded-lg shadow-md focus:ring-2 focus:ring-brand-400 transition-colors duration-200"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
