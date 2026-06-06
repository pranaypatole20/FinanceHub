import "bootstrap/dist/css/bootstrap.min.css";
import "../style/dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Accounts from "../dashboard-pages/accounts";
import Loans from "../dashboard-pages/loans";
import Payees from "../dashboard-pages/payee";
import Transactions from "../dashboard-pages/transaction";
import Statements from "../dashboard-pages/statement";
import Settings from "../dashboard-pages/settings";

const Dashboard = () => {

  const navigate = useNavigate();

  /*STATES*/
  const [activePage, setActivePage] =
    useState("dashboard");

  const [submitMessage, setSubmitMessage] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /*Stores accounts fetched from backend*/
  const [accounts, setAccounts] =
    useState<any[]>([]);

  /*Stores loans fetched from backend*/
  const [loans, setLoans] =
    useState<any[]>([]);

  /*Stores customer details fetched from backend*/
  const [customer, setCustomer] =
    useState<any>(null);

  /*Get logged-in customerId from sessionStorage*/
  const customerId =
    sessionStorage.getItem("customerId");

  /* DASHBOARD PROTECTION
  If customerId does not exist,
  redirect user to login page.
  */
  useEffect(() => {

    if (!customerId) {

      navigate("/login");

    }

  }, []);

  /*FETCH ALL DATA ON PAGE LOAD */
  useEffect(() => {

    fetchAccounts();
    fetchLoans();
    fetchCustomer();

  }, []);

  /* FETCH ACCOUNTS
  API:
  GET /api/v1/accounts/customer/:customerId
  */
  const fetchAccounts = async () => {

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/accounts/customer/${customerId}`
      );
      const result = await response.json();
      if (!response.ok) {
        console.error(result.message);
        return;
      }
      setAccounts(result.data || []);
    } catch (error) {
      console.error(
        "Failed to fetch accounts",
        error
      );
    }
  };

  /* FETCH LOANS
  API:
  GET /api/v1/loans/customer/:customerId
  */
  const fetchLoans = async () => {

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/loans/customer/${customerId}`
      );
      const result = await response.json();
      if (!response.ok) {
        console.error(result.message);
        return;
      }
      setLoans(result.data || []);

    } catch (error) {
      console.error(
        "Failed to fetch loans",
        error
      );
    }
  };

  /* FETCH CUSTOMER DETAILS
   API:
   GET /api/v1/customers/:customerId
  */
  const fetchCustomer = async () => {

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/customers/${customerId}`
      );
      const result = await response.json();
      if (!response.ok) {
        console.error(result.message);
        return;
      }

      setCustomer(result.data);
    } catch (error) {
      console.error(
        "Failed to fetch customer",
        error
      );

    }
  };

  /* LOGOUT FUNCTION */
  const handleLogout = async () => {

    try {
      setIsSubmitting(true);
      const response = await fetch(
        "http://localhost:5000/api/v1/logout",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();
      if (!response.ok) {
        setSubmitMessage(
          result?.message || "Logout failed"
        );
        return;
      }

      /*Remove login session*/
      sessionStorage.removeItem("customerId");
      setSubmitMessage(
        result?.message || "Logout successful"
      );

      navigate("/login");
    } catch {
      setSubmitMessage(
        "Unable to connect to backend API"
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (

    <div className="container-fluid p-0 dashboard-container">
      <div className="row min-vh-100">
        {/* SIDEBAR */}
        <aside className="col-md-3 col-lg-2 sidebar p-0">
          {/* MOBILE TOPBAR */}
          <div className="d-md-none p-3 border-bottom mobile-topbar">
            <div className="d-flex justify-content-between align-items-center">
              <h3 className="logo m-0">
                Smart Bank
              </h3>
              <div className="d-flex align-items-center gap-2">
                <button
                  className="navbar-toggler bg-white px-2 py-1 rounded border-0"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarMenu"
                >
                  ☰
                </button>

                <div className="mobile-avatar">
                  P
                </div>

                {/*  Fixed logout button */}
                <button
                  className="btn btn-light btn-sm mobile-logout"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              </div>
            </div>
          </div>

          {/* SIDEBAR CONTENT */}
          <div
            className="collapse d-md-block sidebar-inner p-4"
            id="sidebarMenu"
          >
            <h1 className="logo d-none d-md-block mb-4">
              Smart Bank
            </h1>
            <nav className="nav flex-column gap-2">
              <button
                className={`btn menu-item ${
                  activePage === "dashboard"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("dashboard")
                }
              >
                Dashboard
              </button>

              <button
                className={`btn menu-item ${
                  activePage === "accounts"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("accounts")
                }
              >
                Accounts
              </button>

              <button
                className={`btn menu-item ${
                  activePage === "loans"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("loans")
                }
              >
                Loans
              </button>

              <button
                className={`btn menu-item ${
                  activePage === "payee"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("payee")
                }
              >
                Payees
              </button>

              <button
                className={`btn menu-item ${
                  activePage === "transaction"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("transaction")
                }
              >
                Transactions
              </button>

              <button
                className={`btn menu-item ${
                  activePage === "statement"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("statement")
                }
              >
                Statements
              </button>

              <button
                className={`btn menu-item ${
                  activePage === "setting"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActivePage("setting")
                }
              >
                Settings
              </button>

            </nav>

            {/* DESKTOP PROFILE */}
            <div className="d-none d-md-block mt-4">

              <div className="profile-box text-center">

                <div className="avatar mx-auto mb-3">
                  P
                </div>

                <h5>
                  {customer?.full_name || "Customer"}
                </h5>

                <p className="small">
                  {customer?.email || "customer@gmail.com"}
                </p>

                <button
                  className="btn btn-light w-100 logout-btn"
                  onClick={handleLogout}
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? "Logging out..."
                    : "Logout"}
                </button>

              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="col-md-9 col-lg-10 p-4 main-content">
          {submitMessage && (
            <div className="alert alert-info mb-3">
              {submitMessage}
            </div>
          )}

          {/* DASHBOARD PAGE */}
          {activePage === "dashboard" && (
            <>
              <h2 className="fw-bold mb-4">
                Dashboard
              </h2>
              {/* CARDS */}
              <div className="row g-3 mb-4">
                {/* TOTAL ACCOUNTS */}
                <div className="col-md-4">
                  <div className="card-box">
                    <p>Total Accounts</p>
                    {/* Dynamic account count */}
                    <h3>
                      {accounts.length}
                    </h3>
                  </div>
                </div>

                {/* ACTIVE LOANS */}
                <div className="col-md-4">
                  <div className="card-box">
                    <p>Active Loans</p>
                    {/*  Dynamic loan count */}
                    <h3>
                      {loans.length}
                    </h3>
                  </div>
                </div>

                {/* KYC STATUS */}
                <div className="col-md-4">
                  <div className="card-box">
                    <p>KYC Status</p>
                    <h3 className="text-success">
                      Verified
                    </h3>
                  </div>
                </div>
              </div>

              {/* MIDDLE SECTION */}
              <div className="row g-3 mb-4">
                {/* ACCOUNTS TABLE */}
                <div className="col-lg-8">
                  <div className="content-box">
                    <h4 className="mb-3">
                      Accounts
                    </h4>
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

                          {/*  Dynamic accounts table */}
                          {accounts.map((account) => (
                            <tr
                              key={account.account_id}
                            >
                              <td>
                                {
                                  account.account_number
                                }
                              </td>
                              <td>
                                {
                                  account.account_type
                                }
                              </td>
                              <td>
                                ₹
                                {Number(
                                  account.available_balance
                                ).toLocaleString()}
                              </td>
                              <td className="text-success fw-bold">
                                {
                                  account.status
                                }
                              </td>
                            </tr>
                          ))}

                          {/* Empty accounts */}
                          {accounts.length === 0 && (
                            <tr>
                              <td
                                colSpan={4}
                                className="text-center text-muted"
                              >
                                No accounts found
                              </td>
                            </tr>
                          )}

                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* LOAN DETAILS */}
                <div className="col-lg-4">
                  <div className="content-box">
                    <h4>Loan Details</h4>
                    {loans.length > 0 ? (
                      <>
                        <p>
                          <strong>Type:</strong>
                          {" "}
                          {loans[0].loan_type}
                        </p>

                        <p>
                          <strong>Status:</strong>
                          {" "}
                          {loans[0].status}
                        </p>

                        <p>
                          <strong>Principal:</strong>
                          {" "}
                          ₹
                          {Number(
                            loans[0].principal_amount
                          ).toLocaleString()}
                        </p>

                        <p>
                          <strong>Rate:</strong>
                          {" "}
                          {loans[0].interest_rate}%
                        </p>

                        <p>
                          <strong>Tenure:</strong>
                          {" "}
                          {loans[0].tenure_months}
                          {" "}months
                        </p>
                      </>
                    ) : (
                      <p>No loans found</p>
                    )}

                  </div>
                </div>
              </div>

              {/* BOTTOM SECTION */}
              <div className="row g-3">
                {/* CUSTOMER INFO */}
                <div className="col-lg-8">
                  <div className="content-box">
                    <h4>Customer Information</h4>
                    {customer ? (
                      <>
                        <p>
                          <strong>Name:</strong>
                          {" "}
                          {customer.full_name}
                        </p>

                        <p>
                          <strong>Email:</strong>
                          {" "}
                          {customer.email}
                        </p>

                        <p>
                          <strong>Mobile:</strong>
                          {" "}
                          {customer.phone}
                        </p>

                        <p>
                          <strong>Status:</strong>
                          {" "}
                          {customer.status}
                        </p>

                      </>
                    ) : (
                      <p>No customer data found</p>
                    )}

                  </div>
                </div>

                {/* MORE DETAILS */}
                <div className="col-lg-4">
                  <div className="content-box">
                    <h4>More Details</h4>

                    {customer ? (
                      <>
                        <p>
                          <strong>PAN:</strong>
                          {" "}
                          {customer.pan_number}
                        </p>

                        <p>
                          <strong>Type:</strong>
                          {" "}
                          {customer.customer_type}
                        </p>

                        <p>
                          <strong>Risk:</strong>
                          {" "}
                          {customer.risk_level}
                        </p>

                      </>
                    ) : (
                      <p>No details found</p>
                    )}

                  </div>
                </div>
              </div>
            </>
          )}

          {/* ACCOUNTS PAGE */}
          {activePage === "accounts" && (
            <Accounts />
          )}

          {/* LOANS PAGE */}
          {activePage === "loans" && (
            <Loans />
          )}

          {/* PAYEE PAGE */}
          {activePage === "payee" && (
            <Payees />
          )}

          {/* TRANSACTION PAGE */}
          {activePage === "transaction" && (
            <Transactions />
          )}

          {/* STATEMENT PAGE */}
          {activePage === "statement" && (
            <Statements />
          )}

          {/* SETTINGS PAGE */}
          {activePage === "setting" && (
            <Settings />
          )}

        </main>
      </div>
    </div>
  );
};

export default Dashboard;