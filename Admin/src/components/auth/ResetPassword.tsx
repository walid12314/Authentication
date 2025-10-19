import { useState } from "react";
import { useParams } from "react-router";
import api from "../../api";
import Alert from "../../components/ui/alert/Alert";

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post(`/users/reset-password/${token}`, { password });
      setAlert({ type: "success", message: "Password reset successfully!" });
    } catch {
      setAlert({ type: "error", message: "Reset link expired or invalid." });
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold mb-4">Reset Password</h2>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter new password"
          className="w-full border p-2 rounded mb-4"
          required
        />
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded"
        >
          Reset Password
        </button>
      </form>
      {alert && (
        <Alert
          variant={alert.type}
          title={alert.type === "success" ? "Success" : "Error"}
          message={alert.message}
        />
      )}
    </div>
  );
};

export default ResetPassword;
