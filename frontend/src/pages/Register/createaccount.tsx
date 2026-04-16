import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";

interface FormData {
  username: string;
  dob: string;
  customerType: string;
  accountType: string;
  mobile: string;
  email: string;
  password: string;
  pan: string;
}

const CreateAccount: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>({
    username: "",
    dob: "",
    customerType: "",
    accountType: "",
    mobile: "",
    email: "",
    password: "",
    pan: "",
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log("Account Created:", form);
    alert("Account Created Successfully!");
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4 fw-bold">Open New Account</h2>

      <form className="card p-4 shadow" onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Date of Birth</label>
            <input
              type="date"
              name="dob"
              className="form-control"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Customer Type</label>
            <select
              name="customerType"
              className="form-control"
              value={form.customerType}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
              <option value="Salary">Salary</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Account Type</label>
            <select
              name="accountType"
              className="form-control"
              value={form.accountType}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
              <option value="Salary">Salary</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Mobile Number</label>
            <input
              type="tel"
              name="mobile"
              className="form-control"
              value={form.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">PAN Number</label>
            <input
              type="text"
              name="pan"
              className="form-control"
              value={form.pan}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Password</label>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i
                  className={`bi ${
                    showPassword ? "bi-eye-slash" : "bi-eye"
                  }`}
                ></i>
              </button>
            </div>
          </div>
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          Create Account
        </button>

        <button
          type="button"
          className="btn btn-link mt-2"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </button>
      </form>
    </div>
  );
};

export default CreateAccount;