import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
    return(
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container">
                <span className="navbar-braand">Smart Bank</span>

        {/* Toggler Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div
          className="collapse navbar-collapse justify-content-between"
          id="navbarContent"
        >
          {/* Center Links */}
          <ul className="navbar-nav mx-auto text-center gap-lg-3">
            <li className="nav-item">
              <Link to="/" className="nav-link fw-semibold">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link fw-semibold">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/support" className="nav-link fw-semibold">
                Support
              </Link>
            </li>
          </ul>

          {/* Right Button */}
          <div className="text-center mt-3 mt-lg-0">
            <Link to="/login" className="btn btn-outline-primary px-4">
              Login
            </Link>
          </div>
        </div>
        </div>
        </nav>
    );
};

export default Header;