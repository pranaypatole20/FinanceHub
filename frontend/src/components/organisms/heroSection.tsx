import React from "react";

const HeroSection: React.FC = () => {

    return (
        <section className="hero-section text-white">
            <div className="container">
                <div className="col-md-6 ">
                    <h1 className="fw-bold display-5 text-white">Smart Banking <span className="gradient-text"> Made Easy </span></h1>
                </div>

                <p className="mt-3 text-white">
                    Manage your finances anytime, anywhere. <br />
                    Open your free account in just minutes and <br />
                    <span className="gradient-text bold">get started!</span>
                </p>
                <button className="btn mt-3 open-account-btn">
                    Open Account →
                </button>


            </div>
        </section>
    );
};

export default HeroSection;