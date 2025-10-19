import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  console.log("ProtectedRoute check:", token);


  if (!token) {
  console.log("Redirecting to /admin/login");
    return <Navigate to="/admin/login" replace />;
  }
  console.log("Access granted");

  return children;
};

export default ProtectedRoute;
