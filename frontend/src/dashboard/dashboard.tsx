import "bootstrap/dist/css/bootstrap.min.css";
import "../style/dashboard.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Accounts from "../dashboard-pages/accounts";
import Loans from "../dashboard-pages/loans";
import Payees from "../dashboard-pages/payee";
import Transactions from "../dashboard-pages/transaction";
import Statements from "../dashboard-pages/statement";
import Settings from "../dashboard-pages/settings";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogout = async () => {
    
    try {
      setIsSubmitting(true);
      const response = await fetch("http://localhost:5000/api/v1/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        }
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitMessage(result?.message || "Logout failed");
        return;
      }

      setSubmitMessage(result?.message || "Logout successful");
      navigate("/login");
    } catch {
      setSubmitMessage("Unable to connect to backend API");
    } finally {
      setIsSubmitting(false);
    }
      
  };
  return (
    <div className="container-fluid p-0 dashboard-container">
      <div className="row min-vh-100">
        {/* Sidebar */}
        <aside className="col-md-3 col-lg-2 sidebar p-0">
          {/* Mobile Top Bar */}
          <div className="d-md-none p-3 border-bottom mobile-topbar">
            <div className="d-flex justify-content-between align-items-center">
              <h3 className="logo m-0">Smart Bank</h3>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="navbar-toggler bg-white px-2 py-1 rounded border-0"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarMenu"
                  aria-controls="sidebarMenu"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  ☰
                </button>

                <div className="mobile-avatar">P</div>

                <button
                  className="btn btn-light btn-sm mobile-logout"
                  onClick={() =>handleLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar Content */}
          <div
            className="collapse d-md-block sidebar-inner p-4"
            id="sidebarMenu"
          >
            <h1 className="logo d-none d-md-block mb-4">Smart Bank</h1>

            <nav className="nav flex-column gap-2">
              <button
                className={`btn menu-item ${
                  activePage === "dashboard" ? "active" : ""
                }`}
                onClick={() => setActivePage("dashboard")}
              >
                Dashboard
              </button>

              <button
                className={`btn menu-item ${activePage === "accounts" ? "active" : ""}`}
                onClick={() => setActivePage("accounts")}>
                Accounts
              </button>

              <button 
                className={`btn menu-item ${activePage === "loans" ? "active" : ""}`}
                onClick={() => setActivePage("loans")}>Loans</button>
              <button className={`btn menu-item ${activePage === "payee" ? "active" : ""}`}
                onClick={() => setActivePage("payee")}>Payees</button>
              <button className={`btn menu-item ${activePage === "transaction" ? "active" : ""}`}
                onClick={() => setActivePage("transaction")}>Transactions</button>
              <button className={`btn menu-item ${activePage === "statement" ? "active" : ""}`}
                onClick={() => setActivePage("statement")}>Statements</button>
              <button className={`btn menu-item ${activePage === "setting" ? "active" : ""}`}
                onClick={() => setActivePage("setting")}>Settings</button>
            </nav>

            {/* Desktop Profile */}
            <div className="d-none d-md-block mt-4">
              <div className="profile-box text-center">
                <div className="avatar mx-auto mb-3">P</div>
                <h5>Pranay Patole</h5>
                <p className="small">pranay@gmail.com</p>

                <button
                  className="btn btn-light w-100 logout-btn"
                  onClick={() => handleLogout()}
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-md-9 col-lg-10 p-4 main-content">
          {/* Dashboard Page */}
          {activePage === "dashboard" && (
            <>
              <h2 className="fw-bold mb-4">Dashboard</h2>

              {/* Cards */}
              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <div className="card-box">
                    <p>Total Accounts</p>
                    <h3>1</h3>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card-box">
                    <p>Active Loans</p>
                    <h3>1</h3>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="card-box">
                    <p>KYC Status</p>
                    <h3 className="text-success">Verified</h3>
                  </div>
                </div>
              </div>

              {/* Middle */}
              <div className="row g-3 mb-4">
                <div className="col-lg-8">
                  <div className="content-box">
                    <h4 className="mb-3">Accounts</h4>

                    <div className="table-responsive">
                      <table className="table">
                        <thead className="table-light">
                          <tr>
                            <th>Account No</th>
                            <th>Type</th>
                            <th>Balance</th>
                            <th>Status</th>
                          </tr>
                        </thead>

                        <tbody>
                          <tr>
                            <td>ACC1775230041420752</td>
                            <td>Savings</td>
                            <td>₹1,00,000</td>
                            <td className="text-success fw-bold">ACTIVE</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="content-box">
                    <h4>Loan Details</h4>
                    <p><strong>Type:</strong> Personal</p>
                    <p><strong>Status:</strong> Disbursed</p>
                    <p><strong>Principal:</strong> ₹1,00,000</p>
                    <p><strong>Rate:</strong> 11% p.a.</p>
                    <p><strong>Tenure:</strong> 12 months</p>
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="row g-3">
                <div className="col-lg-8">
                  <div className="content-box">
                    <h4>Customer Information</h4>
                    <p><strong>Name:</strong> Pranay Patole</p>
                    <p><strong>Email:</strong> pranay@gmail.com</p>
                    <p><strong>Mobile:</strong> 9096666666</p>
                    <p><strong>Status:</strong> Active</p>
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="content-box">
                    <h4>More Details</h4>
                    <p><strong>PAN:</strong> ASSSF52123D</p>
                    <p><strong>Type:</strong> Individual</p>
                    <p><strong>Risk:</strong> Low</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Accounts Page */}
          {activePage === "accounts" && <Accounts />}

          {/* Loans Page */}
          {activePage === "loans" && <Loans />}

          {/* Payee Page */}
          {activePage === "payee" && <Payees />}

          {/* transaction Page */}
          {activePage === "transaction" && <Transactions />}

          {/* statement Page */}
          {activePage === "statement" && <Statements/>}

          {/* settings Page */}
          {activePage === "setting" && <Settings/>}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;