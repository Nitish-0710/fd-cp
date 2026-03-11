import React, { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }) => {
  // Remove TypeScript type annotation
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("careerlens_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email, _password) => {
    // Mock login
    await new Promise((r) => setTimeout(r, 800));
    const u = { id: "1", name: email.split("@")[0], email };
    setUser(u);
    localStorage.setItem("careerlens_user", JSON.stringify(u));
  }, []);

  const register = useCallback(async (name, email, _password) => {
    await new Promise((r) => setTimeout(r, 800));
    const u = { id: "1", name, email };
    setUser(u);
    localStorage.setItem("careerlens_user", JSON.stringify(u));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("careerlens_user");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};