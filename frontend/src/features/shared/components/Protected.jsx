import React from "react";
import { useAuth } from "../../auth/hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";

const Protected = ({ children }) => {
  const { user, initializing } = useAuth(); // State se padha

  console.log("Protected component: user =", user);

  if (initializing) {
    return <div>Loading...</div>; // ya loading dikha do
  }

  if (!user) {
    return <Navigate to="/login" replace />; // guard: wapas bhejo
  }

  return children; // andar jaane do
};

export default Protected;
