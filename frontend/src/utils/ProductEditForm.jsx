import { useState } from "react";
import api from "../utils/api";
import { toast } from "react-toastify";

const ProductEditForm = ({ product, onCancel, onUpdated }) => {
  const [formData, setFormData] = useState({
    title: product.title || "",
    description: product.description || "",
    longDescription: product.longDescription || "",
    slug: product.slug || "",
  });
  const [imageFile, setimageFile] = useState(null);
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
      const uploadedimage = await handleUpload(imageFile);

      const payload = {
        ...formData,
        image: uploadedimage || product.image ,
      };
      await api.put(`/product/${product._id}`, payload);
      toast.success("Product Updated")
      onUpdated();
      onCancel();
    } catch (err) {
      console.error("Error updating product", err);
      toast.error("Product not updated")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-center items-center p-4 overflow-y-auto">
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg p-6 w-full max-w-2xl mx-auto min-h-[400px] max-h-[90vh] overflow-y-auto"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        ✏️ Edit Product
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Short Description */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Short Description
        </label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Long Description */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Long Description
        </label>
        <textarea
          name="longDescription"
          value={formData.longDescription}
          onChange={handleChange}
          rows="4"
          className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Slug */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Slug
        </label>
        <input
          type="text"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* image Upload */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
           Image
        </label>
        <input
          type="file"
          onChange={(e) => setimageFile(e.target.files[0])}
          className="block w-full text-sm text-gray-600"
        />
        {product.image && (
          <p className="text-xs text-gray-500 mt-1">
            Current: <span className="text-blue-600">{product.image}</span>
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

export default ProductEditForm;
    