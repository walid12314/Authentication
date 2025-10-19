import { useState } from "react";
import api from "../../api";
import Alert from "../../components/ui/alert/Alert";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/users/forgot-password", { email });
      setAlert({
        type: "success",
        message: "Password reset link sent to your email.",
      });
    } catch {
      setAlert({ type: "error", message: "Email not found." });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      {alert && (
        <Alert
          variant={alert.type}
          title={alert.type === "success" ? "Success" : "Error"}
          message={alert.message}
        />
      )}
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold mb-4">Forgot Password</h2>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full border p-2 rounded mb-4"
          required
        />
        <button
          type="submit"
          className="w-full bg-brand-600 text-white py-2 rounded"
        >
          Send Reset Link
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
