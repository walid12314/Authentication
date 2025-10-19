// ServicesEditor.tsx
import { useEffect, useState } from "react";
import api from "../../api";
//import { toast } from "react-toastify";

// TailAdmin components (paths you confirmed)
import Input from "../../components/form/input/InputField";
import FileInput from "../../components/form/input/FileInput";
import Textarea from "../../components/form/input/TextArea";
import Alert from "../../components/ui/alert/Alert";
import { Modal } from "../../components/ui/modal/index";
import Spinner from "../../components/common/Loader";

type Service = {
  _id?: string;
  title: string;
  description: string;
  longDescription: string;
  slug: string;
  icon?: string | null;
  bannerImage?: string | null;
};

type ServiceFormProps = {
  initialData?: Service | null;
  onCancel: () => void;
  onSubmit: (data: Service, iconFile: File | null, bannerFile: File | null) => Promise<void>;
  loading?: boolean;
};

function ServiceForm({ initialData = null, onCancel, onSubmit, loading = false }: ServiceFormProps) {
  const [form, setForm] = useState<Service>(
    initialData ?? {
      title: "",
      description: "",
      longDescription: "",
      slug: "",
      icon: "",
      bannerImage: "",
    }
  );
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  
  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Title</label>
        <Input name="title" value={form.title} onChange={handleChange} placeholder="Service title" />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Short description</label>
        <Input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short description"
        />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Long description</label>
        <Textarea
          rows={4}
          value={form.longDescription}
          onChange={(v: string) => setForm((p) => ({ ...p, longDescription: v }))}
          placeholder="Long description"
        />
      </div>

      <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Slug</label>
        <Input name="slug" value={form.slug} onChange={handleChange} placeholder="slug (unique)" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">Icon</label>
          <FileInput
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;
              setIconFile(file);
            }}
          />
          {form.icon && !iconFile && (
            <img
              src={`http://localhost:5000${form.icon}`}
              alt="icon"
              className="mt-3 bg-brand-600 w-28 h-28 object-contain rounded-md border p-1"
            />
          )}
        </div>

        <div>
          <label className="mb-2 block text-base font-medium text-dark dark:text-white">Banner image</label>
          <FileInput
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;
              setBannerFile(file);
            }}
          />
          {form.bannerImage && !bannerFile && (
            <img
              src={`http://localhost:5000${form.bannerImage}`}
              alt="banner"
              className="mt-3 w-full h-32 object-cover rounded-md border"
            />
          )}
        </div>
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
          onClick={() => onSubmit(form, iconFile, bannerFile)}
          disabled={loading}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-md transition"
        >
          {loading ? "Saving" : "Save"}
        </button>
      </div>
    </div>
  );
}

export default function ServicesEditor() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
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

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data || []);
    } catch (err) {
      console.error("Failed to fetch services", err);
      //setAlert({ variant: "error", title: "Load failed", message: "Unable to fetch services." });
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Upload helper: returns file path or null
  const uploadFile = async (file: File | null) => {
    if (!file) return null;
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await api.post("/uploads", fd, { headers: { "Content-Type": "multipart/form-data" } });
      return res.data.filePath;
    } catch (err) {
      console.error("Upload failed", err);
      throw err;
    }
  };

  // Add or update service
  const handleAddOrUpdate = async (data: Service, iconFile: File | null, bannerFile: File | null) => {
    setLoading(true);
    setAlert(null);
    try {
      // Upload files in parallel
      const [iconPath, bannerPath] = await Promise.all([uploadFile(iconFile).catch(() => null), uploadFile(bannerFile).catch(() => null)]);
      const payload = {
        ...data,
        icon: iconPath ?? data.icon ?? null,
        bannerImage: bannerPath ?? data.bannerImage ?? null,
      };

      if (editing && editing._id) {
        await api.put(`/services/${editing._id}`, payload);
          showAlert("success", "Updated", "Service updated successfully.");
      } else {
        await api.post("/services", payload);
          showAlert("success", "Created", "Service added successfully.");
      }

      // Close modal and refresh list
      setShowModal(false);
      setEditing(null);
      await fetchServices();
    } catch (err) {
      console.error("Save failed", err);
      showAlert("error", "Save failed", "Failed to save service. Try again.");

    } finally {
      setLoading(false);
    }
  };

  // Delete
  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Are you sure you want to delete this service?")) return;
    try {
      await api.delete(`/services/${id}`);
      showAlert("info", "Deleted", "Service deleted successfully.");
      fetchServices();
    } catch (err) {
      console.error("Delete failed", err);
      showAlert("info", "Deleted", "Service deleted successfully.");

    }
  };

  if (loading) return <Spinner />;
  
  return (
    <div className="max-w-6xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl shadow relative">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Services Editor</h2>

      {/* Alerts */}
      {alert && (
        <div className="mb-5">
          <Alert variant={alert.variant} title={alert.title} message={alert.message} />
        </div>
      )}

      {/* Services list */}
      <div className="space-y-4 dark:text-white">
        {services.map((svc) => (
          <div
            key={svc._id}
            className="flex items-start justify-between p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-start gap-4">
              {svc.icon && (
                <img
                  src={`http://localhost:5000${svc.icon}`}
                  alt="icon"
                  className="w-14 h-14 object-contain rounded-md border bg-blue-400 p-1"
                />
              )}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{svc.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{svc.description}</p>
                <p className="text-xs text-gray-400 mt-1">
                  Slug: <span className="font-mono">{svc.slug}</span>
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-1">
              <button
                onClick={() => {
                  setEditing(svc);
                  setShowModal(true);
                }}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded-md transition-colors"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(svc._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add button (TailAdmin style) */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => {
            setEditing(null);
            setShowModal(true);
          }}
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold shadow"
        >
          + Add Service
        </button>
      </div>

      {/* Modal for Add/Edit */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} className="max-w-lg p-6" showCloseButton>
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">{editing ? "Edit Service" : "Add New Service"}</h3>

        <ServiceForm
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
