import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Header from "../components/organisms/header";

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const Support: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Your support request has been submitted successfully!");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
    <Header/>
    <div className="support-page">
      {/* Hero Section */}
      <section className="support-hero text-center text-white py-5">
        <div className="container">
          <h1 className="fw-bold display-4">Customer Support</h1>
          <p className="lead mt-3">
            We are here to help you with all your banking needs.
          </p>
        </div>
      </section>

      {/* Support Options */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card shadow border-0 p-4 h-100">
                <h3> Call Us</h3>
                <p className="text-muted">24/7 Toll Free Support</p>
                <h5>1800-123-4567</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow border-0 p-4 h-100">
                <h3>Email Us</h3>
                <p className="text-muted">Get quick email assistance</p>
                <h5>support@smartbank.com</h5>
              </div>
            </div>

          </div>
        </div>
      </section>

     
    </div>
    </>
  );
};


export default Support;