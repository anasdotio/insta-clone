import { useCallback, useContext } from "react";
import { AuthContext } from "../auth.context";
import { getMeApi, loginApi, registerApi } from "../services/auth.api";

export const useAuth = () => {
  const {
    user,
    setUser,
    loading,
    setLoading,
    error,
    setError,
    initializing,
    setInitializing,
  } = useContext(AuthContext);

  const handleLogin = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginApi(userData.email, userData.password);
      setUser(response.data);
      console.log("Login API response:", response.data);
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
      setUser(response.data);
      console.log("Register API response:", response.data);
      setLoading(false);
      return response.data;
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = useCallback(async () => {
    try {
      const response = await getMeApi();
      console.log("Check Auth API response:", response.data);
      setUser(response.data);
    } catch (requestError) {
      setError(requestError);
      setUser(null); // Clear user state on error
    } finally {
      setInitializing(false); // Set initializing to false after the check
    }
  }, [setUser, setInitializing]);

  return {
    user,
    loading,
    error,
    initializing,
    handleLogin,
    handleRegister,
    checkAuth,
  };
};
