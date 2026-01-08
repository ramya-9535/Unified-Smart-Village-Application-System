
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("⚠️ You must log in to access this page.");
   
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
