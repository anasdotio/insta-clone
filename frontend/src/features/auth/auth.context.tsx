import { createContext, useEffect, useState } from "react";
import { login, register, getMe } from "./services/auth.api";

type AuthContextType = {
  user: any | null;
  loading: boolean;
  error: any | null;
  handleLogin: (formData: { email: string; password: string }) => Promise<any>;
  handleRegister: (formData: {
    username: string;
    email: string;
    password: string;
  }) => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (formData: { email: string; password: string }) => {
    try {
      setLoading(true);
      const response = await login(formData);
      setUser(response.data);
      return response.data;
    } catch (err: any) {
      console.error("Error logging in:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (formData: {
    username: string;
    email: string;
    password: string;
  }) => {
    try {
      setLoading(true);
      const response = await register(formData);
      setUser(response);
    } catch (err: any) {
      console.error("Error registering:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, error, handleLogin, handleRegister }}
    >
      {children}
    </AuthContext.Provider>
  );
}
