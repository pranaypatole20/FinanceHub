import { useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../style/statement.css";

type Transaction = {
  id: number;
  transactionId: string;
  amount: number;
  type: "CREDIT" | "DEBIT";
  beneficiary: string;
  status: "SUCCESS" | "FAILED" | "PENDING";
  date: string;
};

export default function Statements() {
  const today = new Date();

  const initial: Transaction[] = [
    {
      id: 1,
      transactionId: "TXN1001",
      amount: 50000,
      type: "CREDIT",
      beneficiary: "Pranay",
      status: "SUCCESS",
      date: "2026-04-09",
    },
    {
      id: 2,
      transactionId: "TXN1002",
      amount: 1000,
      type: "DEBIT",
      beneficiary: "Varun",
      status: "SUCCESS",
      date: "2026-04-03",
    },
  ];

  const [transactions] = useState<Transaction[]>(initial);
  const [activeTab, setActiveTab] = useState<"GENERAL" | "ADVANCED">("GENERAL");

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  /* Email Feature States */
  const [deliveryOption, setDeliveryOption] = useState("Download");

  // simulate logged-in email
  const userEmail = "pranay@gmail.com";
  const [email, setEmail] = useState(userEmail);

  /* Last Month Data */
  const lastMonthTransactions = useMemo(() => {
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    return transactions
      .filter(
        (t) =>
          new Date(t.date) >= lastMonth &&
          new Date(t.date) <= today
      )
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      );
  }, [transactions, today]);

  /* Advanced Filter */
  const filteredTransactions = useMemo(() => {
    if (!fromDate || !toDate) return transactions;

    return transactions
      .filter(
        (t) =>
          new Date(t.date) >= new Date(fromDate) &&
          new Date(t.date) <= new Date(toDate)
      )
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      );
  }, [transactions, fromDate, toDate]);

  const currentData =
    activeTab === "GENERAL"
      ? lastMonthTransactions
      : filteredTransactions;

  /* Actions */
  const downloadFile = (format: string) => {
    alert(`Downloading statement as ${format}`);
  };

  const emailStatement = () => {
    alert(`Statement sent to ${email}`);
  };

  return (
    <div className="container-fluid statements-page">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Statements</h3>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#statementModal"
        >
         + Generate Statement
        </button>
      </div>

      {/* Tabs */}
      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "GENERAL" ? "active" : ""
            }`}
            onClick={() => setActiveTab("GENERAL")}
          >
            General
          </button>
        </li>

        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "ADVANCED" ? "active" : ""
            }`}
            onClick={() => setActiveTab("ADVANCED")}
          >
            Advanced
          </button>
        </li>
      </ul>

      {/* Advanced Filters */}
      {activeTab === "ADVANCED" && (
        <div className="row mb-3">
          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              type="date"
              className="form-control"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card">
        <div className="card-body table-responsive">
            <table className="table align-middle">
            <thead>
                <tr>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Beneficiary Name</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {currentData.length === 0 ? (
                <tr>
                    <td colSpan={7} className="text-center">
                    No transactions found
                    </td>
                </tr>
                ) : (
                currentData.map((t) => (
                    <tr key={t.id}>
                    <td>{t.transactionId}</td>

                    <td>₹{t.amount.toLocaleString()}</td>

                    <td>
                        <span
                        className={
                            t.type === "CREDIT"
                            ? "badge bg-success"
                            : "badge bg-danger"
                        }
                        >
                        {t.type === "CREDIT" ? "Credit" : "Debit"}
                        </span>
                    </td>

                    <td>{t.beneficiary}</td>

                    <td>
                        <span className="badge bg-success">
                        {t.status === "SUCCESS"
                            ? "COMPLETED"
                            : t.status}
                        </span>
                    </td>

                    <td>
                        {new Date(t.date).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        })}
                    </td>

                    <td>
                        <button className="btn btn-sm btn-info me-1">
                        View
                        </button>

                        <button
                        className="btn btn-sm btn-success me-1"
                        onClick={() => downloadFile("PDF")}
                        >
                        Download
                        </button>

                        <button
                        className="btn btn-sm btn-secondary"
                        onClick={emailStatement}
                        >
                        Email
                        </button>
                    </td>
                    </tr>
                ))
                )}
            </tbody>
            </table>
        </div>
        </div>

      {/* Modal */}
      <div className="modal fade" id="statementModal">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Generate Statement</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form>

                <label className="form-label">Select Account</label>
                <select className="form-select mb-2">
                  <option>Savings · ACC1775230041420752</option>
                </select>

                <label className="form-label">Date Range</label>
                <div className="d-flex gap-2 mb-2">
                  <input type="date" className="form-control" />
                  <input type="date" className="form-control" />
                </div>

                <label className="form-label">Format</label>
                <select className="form-select mb-2">
                  <option>PDF</option>
                  <option>CSV</option>
                  <option>Excel</option>
                </select>

                <label className="form-label">Delivery Option</label>
                <select
                  className="form-select mb-3"
                  value={deliveryOption}
                  onChange={(e) => setDeliveryOption(e.target.value)}
                >
                  <option>Download</option>
                  <option>Email</option>
                </select>

                {/* Email Input */}
                {deliveryOption === "Email" && (
                  <>
                    <label className="form-label">Verify Email</label>
                    <input
                      type="email"
                      className="form-control mb-3"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </>
                )}

                <div className="text-end">
                  <button
                    type="button"
                    className="btn btn-secondary me-2"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      if (deliveryOption === "Email") {
                        alert(`Statement sent to ${email}`);
                      } else {
                        alert("Statement downloaded");
                      }
                    }}
                  >
                    Generate
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}