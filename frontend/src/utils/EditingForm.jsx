import { useState } from "react";
import api from "../utils/api";
import { toast } from "react-toastify";

const EditingForm = ({ service, onCancel, onUpdated }) => {
  const [formData, setFormData] = useState({
    title: service.title || "",
    description: service.description || "",
    longDescription: service.longDescription || "",
    slug: service.slug || "",
  });
  const [iconFile, setIconFile] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpload = async (file) => {
    if (!file) return null;
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await api.post("/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.filePath;
    } catch (err) {
      console.error("Upload failed", err);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const uploadedIcon = await handleUpload(iconFile);
      const uploadedBanner = await handleUpload(bannerFile);

      const payload = {
        ...formData,
        icon: uploadedIcon || service.icon,
        bannerImage: uploadedBanner || service.bannerImage,
      };

      await api.put(`/services/${service._id}`, payload);
      toast.success("Service Updated")
      onUpdated();
      onCancel();
    } catch (err) {
      console.error("Error updating service", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-center items-center p-4 overflow-y-auto">
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 shadow-lg p-6 w-full max-w-2xl rounded-lg mx-auto min-h-[400px] max-h-[90vh] overflow-y-auto"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Edit Service
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Short Description */}
      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Short Description
        </label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Long Description */}
      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Long Description
        </label>
        <textarea
          name="longDescription"
          value={formData.longDescription}
          onChange={handleChange}
          rows="4"
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Slug */}
      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Slug
        </label>
        <input
          type="text"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Icon Upload */}
      <div className="mb-4">
        <label className="block font-medium text-gray-700 mb-2">
          Icon
        </label>
        <input
          type="file"
          onChange={(e) => setIconFile(e.target.files[0])}
          className="block w-full text-sm text-gray-600"
        />
        {service.icon && (
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="text-blue-600">{service.icon}</span>
          </p>
        )}
      </div>

      {/* Banner Upload */}
      <div className="mb-6">
        <label className="block font-medium text-gray-700 mb-2">
          Banner Image
        </label>
        <input
          type="file"
          onChange={(e) => setBannerFile(e.target.files[0])}
          className="block w-full text-sm text-gray-600"
        />
        {service.bannerImage && (
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="text-blue-600">{service.bannerImage}</span>
          </p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition"
        >
          {loading ? "Updating..." : "Update"}
        </button>
      </div>
    </form>
    </div>
  );
};

export default EditingForm;
    