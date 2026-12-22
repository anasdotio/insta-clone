import React from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import SpinLoader from "../../shared/components/SpinLoader";

const Register = () => {
  const [formData, setFormData] = React.useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const { handleRegister, loading, error } = useAuth();
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here
    handleRegister(formData).then((res) => res?.id && navigate("/"));
  };
  return (
    <div>
      {error && (
        <div className="error-message bg-red-500 text-white p-2 rounded mb-4">
          {error.response?.data?.message || error.message}
        </div>
      )}
      <h2>Register</h2>
      <form onSubmit={handleRegisterSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleInputChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleInputChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleInputChange}
        />
        <button disabled={loading} type="submit">
          {loading ? <SpinLoader /> : "Register"}
        </button>
      </form>
    </div>
  );
};

export default Register;
