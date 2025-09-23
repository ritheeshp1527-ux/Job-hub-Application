import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [role, setRole] = useState(localStorage.getItem("jobhub_role") || "seeker");

  function switchRole(newRole) {
    setRole(newRole);
    localStorage.setItem("jobhub_role", newRole);
  }

  return <AuthContext.Provider value={{ role, switchRole }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
