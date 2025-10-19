import { useEffect, useState } from "react";
import api from "../../api";
import Input from "../../components/form/input/InputField";
import Textarea from "../../components/form/input/TextArea";
import FileInput from "../../components/form/input/FileInput";
import Alert from "../../components/ui/alert/Alert";
import { Modal } from "../../components/ui/modal/index";
import Spinner from "../../components/common/Loader";

type Product = {
  _id?: string;
  title: string;
  description: string;
  longDescription: string;
  slug: string;
  image?: string | null;
};

type ProductFormProps = {
  initialData?: Product | null;
  onCancel: () => void;
  onSubmit: (data: Product, imageFile: File | null) => Promise<void>;
  loading?: boolean;
};

function ProductForm({
  initialData = null,
  onCancel,
  onSubmit,
  loading = false,
}: ProductFormProps) {
  const [form, setForm] = useState<Product>(
    initialData ?? {
      title: "",
      description: "",
      longDescription: "",
      slug: "",
      image: "",
    }
  );
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">
          Title
        </label>
        <Input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Product title"
        />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">
          Short description
        </label>
        <Input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short description"
        />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">
          Long description
        </label>
        <Textarea
          rows={4}
          value={form.longDescription}
          onChange={(v: string) =>
            setForm((p) => ({ ...p, longDescription: v }))
          }
          placeholder="Detailed description"
        />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">
          Slug
        </label>
        <Input
          name="slug"
          value={form.slug}
          onChange={handleChange}
          placeholder="Unique slug"
        />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">
          Product Image
        </label>
        <FileInput
          onChange={(e) => {
            const file = e.target.files?.[0] ?? null;
            setImageFile(file);
          }}
        />
        {form.image && !imageFile && (
          <img
            src={`http://localhost:5000${form.image}`}
            alt="product"
            className="mt-3 w-32 h-32 object-cover rounded-md border bg-white p-1"
          />
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-md transition"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onSubmit(form, imageFile)}
          disabled={loading}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md transition"
        >
          {loading ? "Saving" : "Save"}
        </button>
      </div>
    </div>
  );
}

export default function ProductEditor() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [alert, setAlert] = useState<{
    variant: "success" | "error" | "warning" | "info";
    title: string;
    message: string;
  } | null>(null);

  // Helper to show and auto-dismiss alerts
  const showAlert = (
    variant: "success" | "error" | "warning" | "info",
    title: string,
    message: string
  ) => {
    setAlert(null); // clear old alert instantly
    setTimeout(() => {
      setAlert({ variant, title, message });
      // Auto-dismiss after 3s
      setTimeout(() => setAlert(null), 3000);
    }, 100);
  };

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await api.get("/product");
      setProducts(res.data || []);
    } catch (err) {
      console.error("Failed to fetch products", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Upload image
  const uploadFile = async (file: File | null) => {
    if (!file) return null;
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await api.post("/uploads", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.filePath;
    } catch (err) {
      console.error("Upload failed", err);
      throw err;
    }
  };

  // Add or update product
  const handleAddOrUpdate = async (data: Product, imageFile: File | null) => {
    setLoading(true);
    setAlert(null);
    try {
      const imagePath = await uploadFile(imageFile).catch(() => null);
      const payload = {
        ...data,
        image: imagePath ?? data.image ?? null,
      };

      if (editing && editing._id) {
        await api.put(`/product/${editing._id}`, payload);
        showAlert("success", "Updated", "Product updated successfully.");
      } else {
        await api.post("/product", payload);
        showAlert("success", "Created", "Product created successfully.");
      }

      setShowModal(false);
      setEditing(null);
      await fetchProducts();
    } catch (err) {
      console.error("Save failed", err);
      showAlert("error", "Save failed", "Failed to save Product. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete product
  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/product/${id}`);
      showAlert("info", "Deleted", "Product deleted successfully.");
      fetchProducts();
    } catch (err) {
      console.error("Delete failed", err);
      showAlert(
        "info",
        "Delete failed",
        "Unable to Delete Product. Try again."
      );
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl shadow relative">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
        Product Editor
      </h2>

      {alert && (
        <div className="mb-5">
          <Alert
            variant={alert.variant}
            title={alert.title}
            message={alert.message}
          />
        </div>
      )}

      {/* Product List */}
      <div className="space-y-4">
        {products.map((p) => (
          <div
            key={p._id}
            className="flex items-start justify-between p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-start gap-4">
              {p.image && (
                <img
                  src={`http://localhost:5000${p.image}`}
                  alt="product"
                  className="w-20 h-20 object-cover rounded-md border bg-white"
                />
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {p.title}
                </h3>
                <p className="text-gray-600 text-sm mt-1">{p.description}</p>
                <p className="text-xs text-gray-400 mt-1">
                  Slug: <span className="font-mono">{p.slug}</span>
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-1">
              <button
                onClick={() => {
                  setEditing(p);
                  setShowModal(true);
                }}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded-md transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Product Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => {
            setEditing(null);
            setShowModal(true);
          }}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold shadow"
        >
          + Add Product
        </button>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        className="max-w-lg p-6"
        showCloseButton
      >
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">
          {editing ? "Edit Product" : "Add New Product"}
        </h3>

        <ProductForm
          initialData={editing}
          onCancel={() => {
            setEditing(null);
            setShowModal(false);
          }}
          onSubmit={handleAddOrUpdate}
          loading={loading}
        />
      </Modal>
    </div>
  );
}
