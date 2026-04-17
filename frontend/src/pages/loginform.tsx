
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface LoginFormData {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState<LoginFormData>({
        email: "",
        password: "",
    });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log("Login Data:", form);

    navigate("/dashboard");  // when the user Enter Details and Login it Redirect to the Dashboard Page.
  };

  return (
    <div className="card shadow-lg border-0 p-4 rounded-4">
      <h3 className="text-center mb-4 fw-bold">Login to continue</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          className="form-control mb-3 rounded-3"
          placeholder="Email Address"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3 rounded-3"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn btn-dark w-100 rounded-3">
          Login
        </button>
      </form>

      <div className="text-center mt-3">
        <small>Don't have an account?</small>
        <br />

        <button
          type="button"
          className="btn btn-link text-decoration-none"
          onClick={() => navigate("/create-account")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
};

export default LoginForm;