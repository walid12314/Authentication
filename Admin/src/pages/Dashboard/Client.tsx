import React, { useEffect, useState } from "react";
import api from "../../api";
import Input from "../../components/form/input/InputField";
import InputFile from "../../components/form/input/FileInput";
import Button from "../../components/ui/button/Button";
import Alert from "../../components/ui/alert/Alert";

interface Logo {
  _id: string;
  logoUrl: string;
}

interface TextData {
  _id?: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

const Client = () => {
  const [textData, setTextData] = useState<TextData>({
    title: "",
    description: "",
    buttonText: "",
    buttonLink: "",
  });
  const [logos, setLogos] = useState<Logo[]>([]);
  const [newLogo, setNewLogo] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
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

  // -------- Load Data --------
  useEffect(() => {
    (async () => {
      try {
        const [textRes, logoRes] = await Promise.all([
          api.get("/client-text"),
          api.get("/client-logo"),
        ]);
        if (textRes.data) setTextData(textRes.data);
        setLogos(logoRes.data || []);
      } catch {
        showAlert("error", "Loading failed", "Failed to load client data");
      }
    })();
  }, []);

  // -------- Text Handlers --------
  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTextData({ ...textData, [e.target.name]: e.target.value });

  const saveText = async () => {
    try {
      setSaving(true);
      if (textData._id) {
        await api.put(`/client-text/${textData._id}`, textData);
        showAlert("success", "Updated", "Text updated successfully");
      } else {
        const res = await api.post("/client-text", textData);
        setTextData((prev) => ({ ...prev, _id: res.data._id }));
        showAlert("success", "Created", "Text created successfully");
      }
    } catch {
      showAlert("error", "Failed", "Failed to save text");
    } finally {
      setSaving(false);
    }
  };

  // -------- Logo Handlers --------
  const handleLogoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewLogo(e.target.files[0]);
    }
  };

  const addLogo = async () => {
    if (!newLogo)
      return showAlert("warning", "info", "Please select a logo first");

    const form = new FormData();
    form.append("file", newLogo);

    try {
      setUploading(true);
      const uploadRes = await api.post("/uploads", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const dbRes = await api.post("/client-logo", {
        logoUrl: uploadRes.data.filePath,
      });
      setLogos((prev) => [...prev, dbRes.data]);
      setNewLogo(null);
      showAlert("success", "Added", "Logo added successfully");
    } catch {
      showAlert("error", "Failed", "Failed to upload logo");
    } finally {
      setUploading(false);
    }
  };

  const deleteLogo = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this logo?")) return;

    try {
      await api.delete(`/client-logo/${id}`);
      setLogos((prev) => prev.filter((l) => l._id !== id));
      showAlert("info", "Removed", "Logo removed successfully");
    } catch {
      showAlert("error", "Failed", "Failed to delete logo");
    }
  };

  // -------- UI --------
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg px-5 py-10 max-w-3xl shadow-xl mx-auto">
      <div className="max-w-3xl mx-auto space-y-10">
        {alert && (
          <div className="mb-5">
            <Alert
              variant={alert.variant}
              title={alert.title}
              message={alert.message}
            />
          </div>
        )}

        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
            Client Section Editor
          </h1>
        </header>

        {/* --- Text Section --- */}
        <section className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
          {["title", "description", "buttonText", "buttonLink"].map((field) => (
            <div key={field} className="mb-5">
              <label htmlFor={field} className="capitalize">
                {field}
              </label>
              <Input
                id={field}
                name={field}
                value={(textData as any)[field] || ""}
                onChange={handleTextChange}
                placeholder={`Enter ${field}`}
              />
            </div>
          ))}

          <Button onClick={saveText} disabled={saving} className="mt-2">
            {saving ? "Saving..." : "Save Text"}
          </Button>
        </section>

        {/* --- Logos Section --- */}
        <section className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-6 flex items-center gap-2">
            Client Logos
          </h2>

          {logos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-6">
              {logos.map((logo) => (
                <div
                  key={logo._id}
                  className="relative group border dark:border-gray-700 rounded-xl p-2 bg-gray-50 dark:bg-gray-900 hover:shadow transition"
                >
                  <img
                    src={`http://localhost:5000${logo.logoUrl}`}
                    alt="client-logo"
                    className="w-full h-24 object-contain"
                  />
                  <button
                    onClick={() => deleteLogo(logo._id)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              No logos uploaded yet.
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <InputFile onChange={handleLogoSelect} />
            <Button onClick={addLogo} disabled={uploading}>
              {uploading ? "Uploading" : "Add Logo"}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Client;
