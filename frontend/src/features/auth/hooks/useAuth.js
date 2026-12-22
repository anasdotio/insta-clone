import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { loginApi, registerApi } from "../services/auth.api";

export const useAuth = () => {
  const { user, setUser, loading, setLoading, error, setError } =
    useContext(AuthContext);

  const handleLogin = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginApi(userData.email, userData.password);
      setUser(response.data);
      setLoading(false);
      return response.data;
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (userData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await registerApi(
        userData.username,
        userData.email,
        userData.password,
      );
      setUser(response.data.data);
      setLoading(false);
      return response.data.data;
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  };

  return { user, loading, error, handleLogin, handleRegister };
};
