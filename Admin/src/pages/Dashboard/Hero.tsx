import { useState, useEffect } from "react";
import api from "../../api";
import routes from "../../Route";
import Input from "../../components/form/input/InputField.js";
import FileInput from "../../components/form/input/FileInput.js";
import Spinner from "../../components/common/Loader.js";
import TextArea from "../../components/form/input/TextArea.js";
import {Dropdown} from "../../components/ui/dropdown/Dropdown.js";
import { DropdownItem } from "../../components/ui/dropdown/DropdownItem.js";
const Hero = () => {
  const [formData, setFormData] = useState({
    subtitle: "",
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    heroImage: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // ✅ Load content on mount
  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get("/home");
        if (res.data) setFormData(res.data);
      } catch (err) {
        console.error("Failed to fetch home content:", err);
        setMessage({ type: "error", text: "Failed to load content" });
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  // ✅ Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save content
  const handleSave = async () => {
    try {
      await api.post("/home", formData);
      console.log(formData);
      setMessage({ type: "success", text: "Home content updated successfully!" });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Failed to update home content" });
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl mx-auto shadow max-w-4xl">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">Edit Home Page Content</h2>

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

      <div className="grid gap-5">
        {/* Subtitle */}
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">Subtitle</label>
          <Input name="subtitle" value={formData.subtitle} onChange={handleChange} placeholder="Enter subtitle" />
        </div>

        {/* Title */}
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">Title</label>
          <Input name="title" value={formData.title} onChange={handleChange} placeholder="Enter title" />
        </div>

        {/* Description */}
        <div>
            <label className="mb-2 block text-base font-medium text-dark dark:text-white">Description</label>
            <TextArea
              rows={3}
              value={formData.description}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, description: value }))
              }
              placeholder="Enter description"
            />
        </div>

        {/* Button Text */}
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">ButtonText</label>
          <Input name="buttonText" value={formData.buttonText} onChange={handleChange} placeholder="Enter button text" />
        </div>

        {/* Button Link */}
        <label className="block text-base font-medium text-dark dark:text-white">ButtonLink</label>
              <div className="relative w-full">
  <button
    type="button"
    onClick={() => setIsDropdownOpen((prev) => !prev)}
    className="dropdown-toggle flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
  >
    <span>
      {formData.buttonLink
        ? routes.find((r) => r.path === formData.buttonLink)?.label
        : "Select Page"}
    </span>

    {isDropdownOpen ? (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 text-gray-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 text-gray-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    )}
  </button>

  <Dropdown
    isOpen={isDropdownOpen}
    onClose={() => setIsDropdownOpen(false)}
    className="left-0 right-0 w-full"
  >
    {routes.map((route) => (
      <DropdownItem
        className="dark:text-white"
        key={route.path}
        onClick={() => {
          setFormData((prev) => ({ ...prev, buttonLink: route.path }));
          setIsDropdownOpen(false);
        }}
      >
        {route.label}
      </DropdownItem>
    ))}
  </Dropdown>
</div>


        {/* Hero Image */}
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Hero Image</label>
        <FileInput
             onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  const formDataObj = new FormData();
                  formDataObj.append("file", file);

                  try {
                    const res = await api.post("/uploads", formDataObj, {
                      headers: { "Content-Type": "multipart/form-data" },
                    });

                    // Save the returned file path to formData
                    setFormData((prev) => ({ ...prev, heroImage: res.data.filePath }));
                    setMessage({ type: "success", text: "Image uploaded successfully!" });
                  } catch (err) {
                    console.error("Upload failed", err);
                    setMessage({ type: "error", text: "Failed to upload image" });
                  }
                }}
              />
        </div>

        {/* Save Button */}
        <div className="text-center mt-6">
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 focus:ring-2 focus:ring-brand-400 transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
