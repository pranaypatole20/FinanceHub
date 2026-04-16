import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/organisms/header";

const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
    <Header/>
      {/* Hero Section */}
      <section className="about-hero text-white">
        <div className="text-center mb-5">
          <h1 className="fw-bold">About Us</h1>
          <p className="text-white fw-bold">
            Empowering people to achieve financial growth through innovative
            banking solutions.
            <br />
            Your trusted partner in modern digital banking solutions.
          </p>
        </div>
      </section>

      <div className="container py-5">
        {/* Who We Are */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <img
              src="/assets/bank-icon.png"
              alt="bank"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-md-6">
            <h3>Who We Are</h3>
            <p>
              Smart Bank is a digital banking platform designed to provide
              seamless and secure financial services. We focus on innovation,
              simplicity, and customer satisfaction.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-light p-4 rounded mb-5">
          <h3 className="text-center mb-3">Why Choose Us</h3>
          <ul className="list-unstyled text-center">
            <li>✅ Secure & Reliable</li>
            <li>✅ Easy to Use Interface</li>
            <li>✅ 24/7 Support</li>
            <li>✅ Fast Transactions</li>
          </ul>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h4>Join Smart Bank Today!</h4>
          <p>Experience the future of banking.</p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/create-account")}>
            Get Started
          </button>
        </div>
      </div>
    </>
  );
};

export default About;