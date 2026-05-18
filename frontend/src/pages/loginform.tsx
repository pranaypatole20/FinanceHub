
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface LoginFormData {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
    const navigate = useNavigate();
    const [submitMessage, setSubmitMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
   
    const [form, setForm] = useState<LoginFormData>({
        email: "",
        password: "",
    });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
   

    const form = event.currentTarget;
     console.log("Login Data:", form);
    const formData = new FormData(form);

    const payload = {
      email: String(formData.get("email") || ""),
      password: String(formData.get("password") || ""),
    };

    setSubmitMessage("");

    try {
      setIsSubmitting(true);
      const response = await fetch("http://localhost:5000/api/v1/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitMessage(result?.message || "Login failed");
        return;
      }

      const customerId = result?.data?.customer_id;
      if (customerId != null) {
        sessionStorage.setItem("customerId", String(customerId));
      }

      setSubmitMessage(result?.message || "Login successful");
      navigate("/dashboard");
    } catch {
      setSubmitMessage("Unable to connect to backend API");
    } finally {
      setIsSubmitting(false);
    }
      // when the user Enter Details and Login it Redirect to the Dashboard Page.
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