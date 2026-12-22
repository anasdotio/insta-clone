import { useState } from "react";
import "../style/form.scss";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const [formData, setFormData] = useState<{ email: string; password: string }>(
    {
      email: "",
      password: "",
    },
  );

  const navigate = useNavigate();

  const [isPassShow, setIsPassShow] = useState(false);

  const { handleLogin, error, loading } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission logic here
    handleLogin(formData).then((res: any) => res.id && navigate("/"));
  };

  return (
    <main>
      <div className="form-container">
        {error && <p className="error-message">{error.message}</p>}
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="enter your email"
            name="email"
            onChange={handleChange}
          />
          <div className="password-field">
            <input
              type={isPassShow ? "text" : "password"}
              placeholder="Password"
              name="password"
              onChange={handleChange}
            />
            <button
              type="button"
              onClick={() => setIsPassShow((show) => !show)}
              aria-label={isPassShow ? "Hide password" : "Show password"}
            >
              {isPassShow ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button disabled={loading} type="submit">
            {loading ? "Loading..." : "Login"}
          </button>
          <p>
            Already have an account?{" "}
            <Link
              to="/register"
              style={{ color: "#3897f0", textDecoration: "none" }}
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
