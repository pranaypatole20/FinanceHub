import React, { useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style/accounts.css";

type Account = {
  id: number;
  name: string;
  accountType: string;
  accountNumber: string;
  email: string;
  phone: string;
  pan: string;
  aadhaar: string;
  deposit: number;
  status: string;
  openingDate: string;
};

export default function Accounts() {
  const today = new Date().toISOString().split("T")[0];

  const initial: Account[] = [
    {
      id: 1,
      name: "Pranay Patole",
      accountType: "Savings",
      accountNumber: "ACC10024578",
      email: "pranay@example.com",
      phone: "9876543210",
      pan: "ABCDE1234F",
      aadhaar: "123412341234",
      deposit: 120000,
      status: "ACTIVE",
      openingDate: today,
    },
  ];

  const [accounts, setAccounts] = useState<Account[]>(initial);

  const [formData, setFormData] = useState<Account>({
    id: 0,
    name: "",
    accountType: "Savings",
    accountNumber: "",
    email: "",
    phone: "",
    pan: "",
    aadhaar: "",
    deposit: 0,
    status: "PENDING",
    openingDate: today,
  });

  const [view, setView] = useState<Account | null>(null);
  const [editing, setEditing] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredAccounts = useMemo(() => {
    return accounts.filter((a) => {
      const matchSearch =
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.accountNumber.toLowerCase().includes(search.toLowerCase());

      const matchType =
        typeFilter === "ALL" ? true : a.accountType === typeFilter;

      const matchStatus =
        statusFilter === "ALL" ? true : a.status === statusFilter;

      return matchSearch && matchType && matchStatus;
    });
  }, [accounts, search, typeFilter, statusFilter]);

  const totals = useMemo(
    () => ({
      count: filteredAccounts.length,
      balance: filteredAccounts.reduce((sum, item) => sum + item.deposit, ""),
    }),
    [filteredAccounts]
  );

  const reset = () =>
    setFormData({
      id: 0,
      name: "",
      accountType: "Savings",
      accountNumber: "",
      email: "",
      phone: "",
      pan: "",
      aadhaar: "",
      deposit: 0,
      status: "PENDING",
      openingDate: today,
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "deposit" ? Number(value) : value,
    });
  };

  const save = () => {
    if (formData.deposit <= 0) {
      alert("Please enter valid deposit amount.");
      return;
    }

    if (editing) {
      setAccounts(accounts.map((a) => (a.id === formData.id ? formData : a)));
    } else {
      const dummyAccNo = "ACC" + Date.now();

      setAccounts([
        ...accounts,
        {
          ...formData,
          id: Date.now(),
          accountNumber: dummyAccNo,
          status: "PENDING",
          openingDate: today,
        },
      ]);
    }

    setEditing(false);
    reset();
  };

  const edit = (account: Account) => {
    setFormData(account);
    setEditing(true);
  };

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="fw-bold m-0">Accounts</h2>
          <small className="text-muted">Manage all your accounts</small>
        </div>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#accountModal"
          onClick={() => {
            reset();
            setEditing(false);
          }}
        >
          + Add Account
        </button>
      </div>

      {/* Search + Filters */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or account no..."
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
            <option value="Savings">Savings</option>
            <option value="Current">Current</option>
            <option value="Salary">Salary</option>
            <option value="FD">FD</option>
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="PENDING">Pending</option>
            <option value="LOCKED">Locked</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-5">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Total Accounts</p>
            <h3>{totals.count}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Total Balance</p>
            <h3>₹{totals.balance.toLocaleString()}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Primary Type</p>
            <h3>{filteredAccounts[0]?.accountType || "-"}</h3>
          </div>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="card shadow-sm table-card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Holder</th>
                  <th>Account No</th>
                  <th>Type</th>
                  <th>Balance</th>
                  <th>Opening Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredAccounts.map((a) => (
                  <tr key={a.id}>
                    <td>{a.name}</td>
                    <td>{a.accountNumber}</td>
                    <td>{a.accountType}</td>
                    <td>₹{a.deposit.toLocaleString()}</td>
                    <td>{a.openingDate}</td>

                    <td>
                      <span
                        className={`badge ${
                          a.status === "ACTIVE"
                            ? "bg-success"
                            : a.status === "LOCKED"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>

                    <td className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-sm btn-info"
                        data-bs-toggle="modal"
                        data-bs-target="#viewModal"
                        onClick={() => setView(a)}
                      >
                        View
                      </button>

                      <button
                        className="btn btn-sm btn-warning"
                        data-bs-toggle="modal"
                        data-bs-target="#accountModal"
                        onClick={() => edit(a)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredAccounts.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-4">
                      No accounts found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <div className="modal fade" id="accountModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editing ? "Edit Account" : "Add New Account"}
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
                <input
                  type="text"
                  name="name"
                  placeholder="Account Holder Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-control mb-2"
                />

                <select
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleChange}
                  className="form-select mb-2"
                >
                  <option value="Savings">Savings</option>
                  <option value="Current">Current</option>
                  <option value="Salary">Salary</option>
                  <option value="FD">FD</option>
                </select>

                <input
                  type="date"
                  name="openingDate"
                  value={formData.openingDate}
                  readOnly
                  className="form-control mb-2"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-control mb-2"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Mobile Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="form-control mb-2"
                />

                <input
                  type="text"
                  name="pan"
                  placeholder="PAN Number"
                  value={formData.pan}
                  onChange={handleChange}
                  className="form-control mb-2"
                />

                <input
                  type="text"
                  name="aadhaar"
                  placeholder="Aadhaar Number"
                  value={formData.aadhaar}
                  onChange={handleChange}
                  className="form-control mb-2"
                />

                <input
                  type="number"
                  name="deposit"
                  placeholder="Initial Deposit Amount"
                  value={formData.deposit === 0 ? "" : formData.deposit}
                  onChange={handleChange}
                  className="form-control mb-3"
                  required
                />

                <button
                  type="submit"
                  className="btn btn-success w-100"
                  data-bs-dismiss="modal"
                >
                  {editing ? "Update Account" : "Create Account"}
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
              <h5 className="modal-title">Account Details</h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              {view && (
                <>
                  <p><strong>Name:</strong> {view.name}</p>
                  <p><strong>Account Type:</strong> {view.accountType}</p>
                  <p><strong>Account No:</strong> {view.accountNumber}</p>
                  <p><strong>Email:</strong> {view.email}</p>
                  <p><strong>Phone:</strong> {view.phone}</p>
                  <p><strong>PAN:</strong> {view.pan}</p>
                  <p><strong>Aadhaar:</strong> {view.aadhaar}</p>
                  <p><strong>Deposit:</strong> ₹{view.deposit.toLocaleString()}</p>
                  <p><strong>Opening Date:</strong> {view.openingDate}</p>
                  <p><strong>Status:</strong> {view.status}</p>
                </>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}