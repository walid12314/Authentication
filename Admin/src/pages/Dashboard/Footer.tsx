import { useState, useEffect } from "react";
import api from "../../api";
import Input from "../../components/form/input/InputField";
import InputFile from "../../components/form/input/FileInput";
import Button from "../../components/ui/button/Button";
import Alert from "../../components/ui/alert/Alert";
import Spinner from "../../components/common/Loader";
import TextArea from "../../components/form/input/TextArea";

interface Office {
  address: string;
  phone: string;
  email: string;
}

interface FooterData {
  _id?: string;
  description: string;
  services: string[];
  quickLinks: string[];
  socials: string[];
  office: Office;
  logo?: string;
  copyright: string;
}

interface ArrayInputGridProps {
  label: string;
  items: string[];
  onChange: (updated: string[]) => void;
}

// ── Reusable Array Input Grid ──
const ArrayInputGrid = ({ label, items, onChange }: ArrayInputGridProps) => {
  const updateItem = (idx: number, value: string) => {
    const updated = [...items];
    updated[idx] = value;
    onChange(updated);
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const addItem = () => onChange([...items, ""]);

  return (
    <div className="mb-6">
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">{label}</label>
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-2 mb-2">
          <Input
            type="text"
            value={item}
            onChange={(e) => updateItem(idx, e.target.value)}
            placeholder={`Enter ${label.slice(0, -1)}…`}
          />
          <Button
            onClick={() => removeItem(idx)}
            className="bg-red-500 hover:bg-red-600 text-white"
          >
            ✕
          </Button>
        </div>
      ))}
      <Button
        onClick={addItem}
        className="mt-2 bg-blue-600 hover:bg-blue-700 text-white"
      >
        + Add {label.slice(0, -1)}
      </Button>
    </div>
  );
};

const Footer = () => {
  const [footer, setFooter] = useState<FooterData | null>(null);
  const [loading, setLoading] = useState(false);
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
  
  // ── Fetch Footer Data ──
  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/footer");
        setFooter(res.data);
      } catch (err) {
        showAlert("error","Failed" ,"Failed to load footer data");
      }
    })();
  }, []);

  // ── Handle File Upload ──
  const handleUpload = async (file: File | null) => {
    if (!file) return null;
    const form = new FormData();
    form.append("file", file);
    try {
      const res = await api.post("/uploads", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data.filePath;
    } catch (err) {
      showAlert("error","Failed" ,"File upload failed");
      return null;
    }
  };

  // ── Save Changes ──
  const handleSave = async () => {
    if (!footer) return;
    setLoading(true);
    try {
      await api.put(`/footer/${footer._id}`, footer);
      showAlert("success","Updated" ,"Footer updated successfully!");
    } catch (err) {
      showAlert("error", "Failed","Failed to update footer");
    } finally {
      setLoading(false);
    }
  };

  if (!footer) return <Spinner />;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">
        Footer Editor
      </h2>
      {alert && (
              <div className="mb-5">
                <Alert variant={alert.variant} title={alert.title} message={alert.message} />
              </div>
            )}
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Description</label>
        <TextArea
            value={footer.description}
            onChange={(e) =>
              setFooter({ ...footer, description: e })
            }
            rows={4}
            className="w-full border rounded-md p-3 mb-6 focus:ring-2 focus:ring-violet-500 outline-none dark:bg-gray-800 dark:text-gray-200"
          />

          <ArrayInputGrid
            label="Services"
            items={footer.services}
            onChange={(val) => setFooter({ ...footer, services: val })}
          />

          <ArrayInputGrid
            label="Quick Links"
            items={footer.quickLinks}
            onChange={(val) => setFooter({ ...footer, quickLinks: val })}
          />
        </div>

        {/* Right Column */}
        <div>
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Office</label>
          <div className="space-y-3 mb-6">
            <Input
              placeholder="Address"
              value={footer.office.address}
              onChange={(e) =>
                setFooter({
                  ...footer,
                  office: { ...footer.office, address: e.target.value },
                })
              }
            />
            <Input
              placeholder="Phone"
              value={footer.office.phone}
              onChange={(e) =>
                setFooter({
                  ...footer,
                  office: { ...footer.office, phone: e.target.value },
                })
              }
            />
            <Input
              type="email"
              placeholder="Email"
              value={footer.office.email}
              onChange={(e) =>
                setFooter({
                  ...footer,
                  office: { ...footer.office, email: e.target.value },
                })
              }
            />
          </div>

          <ArrayInputGrid
            label="Socials"
            items={footer.socials}
            onChange={(val) => setFooter({ ...footer, socials: val })}
          />
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Copyright</label>
          <Input
            type="text"
            value={footer.copyright}
            onChange={(e) =>
              setFooter({ ...footer, copyright: e.target.value })
            }
            className="mb-6"
          />

          {/* Logo Upload */}
          <div className="mb-6">
        <label className="mb-2 block text-base font-medium text-dark dark:text-white">Logo</label>

            {footer.logo && (
              <img
                src={`http://localhost:5000${footer.logo}`}
                alt="footer-logo"
                width={150}
                className="rounded-xl object-cover bg-blue-600 mb-2 border"
              />
            )}
            <InputFile
              onChange={async (e) => {
                const file = e.target.files?.[0] || null;
                const path = await handleUpload(file);
                if (path) setFooter({ ...footer, logo: path });
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end mt-6">
        <Button
          onClick={handleSave}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          {loading ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </div>
  );
};

export default Footer;
