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
                <h3> 📞 Call Us</h3>
                <p className="text-muted">24/7 Toll Free Support</p>
                <h5>1800-123-4567</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow border-0 p-4 h-100">
                <h3> 📧 Email Us</h3>
                <p className="text-muted">Get quick email assistance</p>
                <h5>support@smartbank.com</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow border-0 p-4 h-100">
                <h3>💬 Chat With Us </h3>
                <p className="text-muted">Instant support via live chat</p>
                <button className="btn btn-primary">Start Chat</button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Support Form */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow border-0 p-4">
                <h2 className="text-center mb-4">Raise a Support Ticket</h2>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="form-control"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        className="form-control"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        className="form-control"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <textarea
                        name="message"
                        rows={5}
                        placeholder="Describe your issue..."
                        className="form-control"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 text-center">
                      <button
                        type="submit"
                        className="btn btn-primary px-5 py-2"
                      >
                        Submit Request
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Frequently Asked Questions</h2>

          <div className="accordion" id="faqAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq1"
                >
                  How do I reset my internet banking password?
                </button>
              </h2>
              <div
                id="faq1"
                className="accordion-collapse collapse show"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  Click on Forgot Password on the login page and follow the steps.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq2"
                >
                  How can I open a new account?
                </button>
              </h2>
              <div
                id="faq2"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  Visit our Open Account page and submit your details online.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#faq3"
                >
                  Is Smart Bank secure?
                </button>
              </h2>
              <div
                id="faq3"
                className="accordion-collapse collapse"
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  Yes, we use advanced encryption and security systems.
                </div>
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