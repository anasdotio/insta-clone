import { useState } from "react";
import "../style/form.scss";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

interface FormData {
  username: string;
  email: string;
  password: string;
}
const Register = () => {
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  });

  const [isPassShow, setIsPassShow] = useState(false);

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

    axios
      .post("http://localhost:3000/api/auth/register", formData, {
        withCredentials: true,
      })
      .then((res) => console.log(res.data));

    console.log(formData);
  };

  return (
    <main>
      <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            name="username"
            onChange={handleChange}
          />
          <input
            type="email"
            placeholder="Email"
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

          <button type="submit">Register</button>
          <p>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "#3897f0", textDecoration: "none" }}
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Register;
