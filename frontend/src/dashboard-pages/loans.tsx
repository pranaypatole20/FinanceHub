import React, { useMemo, useState } from "react";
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

export default function Loans() {
  const initialLoans: Loan[] = [
    {
      id: 1,
      loanId: "LN1001",
      type: "Home",
      amount: 500000,
      interest: 8.5,
      tenure: "10 Years",
      outstanding: 420000,
      status: "Active",
    },
    {
      id: 2,
      loanId: "LN1002",
      type: "Car",
      amount: 300000,
      interest: 9.2,
      tenure: "5 Years",
      outstanding: 0,
      status: "Closed",
    },
  ];

  const [loans, setLoans] = useState<Loan[]>(initialLoans);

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
      type: "Home",
      amount: 0,
      interest: 0,
      tenure: "",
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

  const save = () => {
    if (formData.amount <= 0) {
      alert("Please enter valid loan amount.");
      return;
    }

    if (editing) {
      setLoans(
        loans.map((loan) =>
          loan.id === formData.id ? formData : loan
        )
      );
    } else {
      const loanNo = "LN" + Date.now();

      setLoans([
        ...loans,
        {
          ...formData,
          id: Date.now(),
          loanId: loanNo,
          status: "Pending",
        },
      ]);
    }

    setEditing(false);
    reset();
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
            <option value="Home">Home</option>
            <option value="Car">Car</option>
            <option value="Personal">Personal</option>
            <option value="Education">Education</option>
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
                  onChange={handleChange}
                  className="form-select mb-2"
                >
                  <option value="Home">Home</option>
                  <option value="Car">Car</option>
                  <option value="Personal">Personal</option>
                  <option value="Education">Education</option>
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