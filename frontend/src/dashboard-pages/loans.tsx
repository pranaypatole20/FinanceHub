import React, { useEffect, useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style/loans.css";

type Loan = {
  id: number;
  loanId: string;
  type: string;
  amount: number;
  interest: number;
  tenure: string;
  outstanding: number;
  status: "Active" | "Closed" | "Pending";
};

type LoanType = {
  loan_type_id: number;
  loan_type: string;
  roi: number;
  min_tenure: number;
  max_tenure: number;
  status: string;
};

const API_URL = "http://localhost:5000/api/v1/loans";
const LOAN_TYPES_URL = "http://localhost:5000/api/v1/loan-types";

const mapLoanStatus = (status: string) => {
  const value = String(status).toUpperCase();
  if (value === "ACTIVE" || value === "DISBURSED") return "Active";
  if (value === "CLOSED" || value === "WRITTEN_OFF") return "Closed";
  return "Pending";
};

const parseTenureMonths = (tenure: string) => {
  const value = tenure.trim();
  const yearMatch = value.match(/(\d+(?:\.\d+)?)\s*years?/i);
  if (yearMatch) {
    return Math.round(Number(yearMatch[1]) * 12);
  }
  const monthMatch = value.match(/(\d+(?:\.\d+)?)\s*months?/i);
  if (monthMatch) {
    return Math.round(Number(monthMatch[1]));
  }
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0
    ? Math.round(numeric)
    : 12;
};

const formatLoan = (loan: any): Loan => ({
  id: Number(loan.loan_id || loan.id || 0),
  loanId: loan.loan_account_number || loan.loanId || "",
  type: loan.loan_type || loan.type || "Home",
  amount: Number(loan.principal_amount || loan.amount || 0),
  interest: Number(loan.interest_rate_annual || loan.interest || 0),
  tenure: loan.tenure_months
    ? `${loan.tenure_months} Months`
    : loan.tenure || "",
  outstanding: Number(
    loan.outstanding ??
      (loan.principal_amount != null
        ? loan.principal_amount - (loan.disbursed_amount ?? 0)
        : loan.amount ?? 0)
  ),
  status: mapLoanStatus(loan.loan_status || loan.status || "Pending"),
});

export default function Loans() {
  const today = new Date().toISOString().split("T")[0];
  const customerId = sessionStorage.getItem("customerId");

  const [loans, setLoans] = useState<Loan[]>([]);
  const [loanTypes, setLoanTypes] = useState<LoanType[]>([]);

  const [formData, setFormData] = useState<Loan>({
    id: 0,
    loanId: "",
    type: "Home",
    amount: 0,
    interest: 0,
    tenure: "",
    outstanding: 0,
    status: "Pending",
  });

  const [view, setView] = useState<Loan | null>(null);
  const [editing, setEditing] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isLoading, setIsLoading] = useState(false);

  const selectedLoanType = loanTypes.find(
    (type) => type.loan_type === formData.type
  );

  useEffect(() => {
    fetchLoanTypes();
  }, []);

  useEffect(() => {
    if (loanTypes.length === 0) return;
    const currentTypeExists = loanTypes.some(
      (type) => type.loan_type === formData.type
    );
    if (!currentTypeExists) {
      setFormData((prev) => ({
        ...prev,
        type: loanTypes[0].loan_type,
        tenure: `${loanTypes[0].min_tenure}`,
      }));
    }
  }, [loanTypes, formData.type]);

  const fetchLoanTypes = async () => {
    try {
      const response = await fetch(LOAN_TYPES_URL);
      const result = await response.json();

      if (!response.ok) {
        console.error(result.message || "Unable to fetch loan types");
        return;
      }

      setLoanTypes(result.data || []);
    } catch (error) {
      console.error("Failed to load loan types", error);
    }
  };

  useEffect(() => {
    if (customerId) {
      fetchLoans();
    }
  }, [customerId]);

  const fetchLoans = async () => {
    if (!customerId) return;
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/customer/${customerId}`
      );
      const result = await response.json();

      if (!response.ok) {
        console.error(result.message || "Unable to fetch loans");
        return;
      }

      const formatted = (result.data || []).map((loan: any) =>
        formatLoan(loan)
      );

      setLoans(formatted);
    } catch (error) {
      console.error("Failed to load loans", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredLoans = useMemo(() => {
    return loans.filter((loan) => {
      const matchSearch =
        loan.loanId.toLowerCase().includes(search.toLowerCase()) ||
        loan.type.toLowerCase().includes(search.toLowerCase());

      const matchType =
        typeFilter === "ALL" ? true : loan.type === typeFilter;

      const matchStatus =
        statusFilter === "ALL" ? true : loan.status === statusFilter;

      return matchSearch && matchType && matchStatus;
    });
  }, [loans, search, typeFilter, statusFilter]);

  const totals = useMemo(
    () => ({
      count: filteredLoans.length,
      outstanding: filteredLoans.reduce(
        (sum, item) => sum + item.outstanding,
        0
      ),
      active: filteredLoans.filter(
        (loan) => loan.status === "Active"
      ).length,
    }),
    [filteredLoans]
  );

  const reset = () =>
    setFormData({
      id: 0,
      loanId: "",
      type: loanTypes[0]?.loan_type ?? "Home",
      amount: 0,
      interest: 0,
      tenure: loanTypes[0] ? `${loanTypes[0].min_tenure}` : "",
      outstanding: 0,
      status: "Pending",
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "amount" ||
        name === "interest" ||
        name === "outstanding"
          ? Number(value)
          : value,
    });
  };

  const handleTypeChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const selectedType = e.target.value;
    const matchingType = loanTypes.find(
      (loanType) => loanType.loan_type === selectedType
    );

    setFormData({
      ...formData,
      type: selectedType,
      tenure: matchingType ? `${matchingType.min_tenure}` : formData.tenure,
    });
  };

  const save = async () => {
    if (formData.amount <= 0) {
      alert("Please enter valid loan amount.");
      return;
    }

    const tenureMonths = parseTenureMonths(formData.tenure);
    if (!Number.isFinite(tenureMonths) || tenureMonths <= 0) {
      alert("Please enter a valid tenure in months.");
      return;
    }

    if (selectedLoanType) {
      if (
        tenureMonths < selectedLoanType.min_tenure ||
        tenureMonths > selectedLoanType.max_tenure
      ) {
        alert(
          `Tenure must be between ${selectedLoanType.min_tenure} and ${selectedLoanType.max_tenure} months for ${selectedLoanType.loan_type} loans.`
        );
        return;
      }
    }

    if (editing) {
      setLoans(
        loans.map((loan) =>
          loan.id === formData.id ? formData : loan
        )
      );
      setEditing(false);
      reset();
      return;
    }

    if (!customerId) {
      alert("Missing customer information. Please log in again.");
      return;
    }

    const payload = {
      customer_id: Number(customerId),
      loan_type: formData.type,
      principal_amount: formData.amount,
      tenure_months: tenureMonths,
      interest_rate_annual: formData.interest || undefined,
      start_date: today,
      loan_status: "APPLIED",
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Unable to create loan.");
        return;
      }

      const createdLoan = formatLoan(result.data);
      setLoans([createdLoan, ...loans]);
      setEditing(false);
      reset();
    } catch (error) {
      console.error(error);
      alert("Could not connect to backend loan service.");
    }
  };

  const edit = (loan: Loan) => {
    setFormData(loan);
    setEditing(true);
  };

  const repay = (loan: Loan) => {
    const pay = Number(prompt("Enter repayment amount"));

    if (!pay || pay <= 0) return;

    setLoans(
      loans.map((item) => {
        if (item.id === loan.id) {
          const balance = item.outstanding - pay;

          return {
            ...item,
            outstanding: balance > 0 ? balance : 0,
            status: balance <= 0 ? "Closed" : "Active",
          };
        }

        return item;
      })
    );
  };

  return (
    <div className="container-fluid">
      {!customerId ? (
        <div className="alert alert-warning mb-4">
          No customer found. Please log in again to load loans.
        </div>
      ) : isLoading ? (
        <div className="alert alert-info mb-4">
          Loading loans...
        </div>
      ) : null}

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="fw-bold m-0">Loans</h2>
          <small className="text-muted">
            Manage all your loans
          </small>
        </div>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#loanModal"
          onClick={() => {
            reset();
            setEditing(false);
          }}
        >
          + Add Loan
        </button>
      </div>

      {/* Filters */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search Loan ID / Type"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="ALL">All Types</option>
            {loanTypes.length > 0 ? (
              loanTypes.map((loanType) => (
                <option
                  key={loanType.loan_type_id}
                  value={loanType.loan_type}
                >
                  {loanType.loan_type}
                </option>
              ))
            ) : (
              <>
                <option value="Home">Home</option>
                <option value="Car">Car</option>
                <option value="Personal">Personal</option>
                <option value="Education">Education</option>
              </>
            )}
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Summary */}
      <div className="row g-3 mb-5">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Total Loans</p>
            <h3>{totals.count}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Outstanding Balance</p>
            <h3>₹{totals.outstanding.toLocaleString()}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Active Loans</p>
            <h3>{totals.active}</h3>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm table-card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Loan ID</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Interest</th>
                  <th>Tenure</th>
                  <th>Outstanding</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredLoans.map((loan) => (
                  <tr key={loan.id}>
                    <td>{loan.loanId}</td>
                    <td>{loan.type}</td>
                    <td>₹{loan.amount.toLocaleString()}</td>
                    <td>{loan.interest}%</td>
                    <td>{loan.tenure}</td>
                    <td>₹{loan.outstanding.toLocaleString()}</td>

                    <td>
                      <span
                        className={`badge ${
                          loan.status === "Active"
                            ? "bg-success"
                            : loan.status === "Closed"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {loan.status}
                      </span>
                    </td>

                    <td className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-sm btn-info"
                        data-bs-toggle="modal"
                        data-bs-target="#viewModal"
                        onClick={() => setView(loan)}
                      >
                        View
                      </button>

                      <button
                        className="btn btn-sm btn-warning"
                        data-bs-toggle="modal"
                        data-bs-target="#loanModal"
                        onClick={() => edit(loan)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => repay(loan)}
                      >
                        Repay
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredLoans.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="text-center text-muted py-4"
                    >
                      No loans found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <div className="modal fade" id="loanModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editing ? "Edit Loan" : "Add New Loan"}
              </h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  save();
                }}
              >
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleTypeChange}
                  className="form-select mb-2"
                >
                  {loanTypes.length > 0 ? (
                    loanTypes.map((loanType) => (
                      <option
                        key={loanType.loan_type_id}
                        value={loanType.loan_type}
                      >
                        {loanType.loan_type}
                      </option>
                    ))
                  ) : (
                    <>
                      <option value="Home">Home</option>
                      <option value="Car">Car</option>
                      <option value="Personal">Personal</option>
                      <option value="Education">Education</option>
                    </>
                  )}
                </select>

                <input
                  type="number"
                  name="amount"
                  placeholder="Loan Amount"
                  value={formData.amount === 0 ? "" : formData.amount}
                  onChange={handleChange}
                  className="form-control mb-2"
                  required
                />

                <input
                  type="number"
                  name="interest"
                  placeholder="Interest %"
                  value={
                    formData.interest === 0
                      ? ""
                      : formData.interest
                  }
                  onChange={handleChange}
                  className="form-control mb-2"
                  required
                />

                <input
                  type="text"
                  name="tenure"
                  placeholder="Tenure"
                  value={formData.tenure}
                  onChange={handleChange}
                  className="form-control mb-2"
                  required
                />
                {selectedLoanType && (
                  <div className="form-text mb-2">
                    Enter tenure between {selectedLoanType.min_tenure} and {selectedLoanType.max_tenure} months for {selectedLoanType.loan_type} loans.
                  </div>
                )}

                <input
                  type="number"
                  name="outstanding"
                  placeholder="Outstanding"
                  value={
                    formData.outstanding === 0
                      ? ""
                      : formData.outstanding
                  }
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
                />

                <button
                  type="submit"
                  className="btn btn-success w-100"
                  data-bs-dismiss="modal"
                >
                  {editing ? "Update Loan" : "Create Loan"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <div className="modal fade" id="viewModal" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Loan Details</h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              {view && (
                <>
                  <p><strong>Loan ID:</strong> {view.loanId}</p>
                  <p><strong>Type:</strong> {view.type}</p>
                  <p><strong>Amount:</strong> ₹{view.amount.toLocaleString()}</p>
                  <p><strong>Interest:</strong> {view.interest}%</p>
                  <p><strong>Tenure:</strong> {view.tenure}</p>
                  <p><strong>Outstanding:</strong> ₹{view.outstanding.toLocaleString()}</p>
                  <p><strong>Status:</strong> {view.status}</p>
                </>
              )}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}