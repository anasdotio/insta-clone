import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import SpinLoader from "../../shared/components/SpinLoader";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { loading, handleLogin, error } = useAuth();
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    handleLogin({ email, password }).then((res) => res?.id && navigate("/"));
    setEmail("");
    setPassword("");
  };

  return (
    <div className="login flex flex-col items-center justify-center min-h-screen">
      {error && (
        <div className="error-message bg-red-500 text-white p-2 rounded mb-4">
          {error.response?.data?.message || error.message}
        </div>
      )}
      <h2>Login</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button disabled={loading} type="submit">
          {loading ? <SpinLoader className="h-4 w-4" /> : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
