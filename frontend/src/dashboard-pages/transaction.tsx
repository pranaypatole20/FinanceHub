import React, { useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style/transaction.css";

type Transaction = {
  id: number;
  transactionId: string;
  dateTime: string;
  description: string;
  type: "DEBIT" | "CREDIT";
  amount: number;
  balance: number;
  status: "SUCCESS" | "FAILED" | "PENDING";
};

export default function Transactions() {
  const now = new Date().toISOString().slice(0, 16);

  const initial: Transaction[] = [
    {
      id: 1,
      transactionId: "TXN100001",
      dateTime: now,
      description: "Transfer to Payee",
      type: "DEBIT",
      amount: 5000,
      balance: 115000,
      status: "SUCCESS",
    },
    {
      id: 2,
      transactionId: "TXN100002",
      dateTime: now,
      description: "Salary Credit",
      type: "CREDIT",
      amount: 25000,
      balance: 140000,
      status: "SUCCESS",
    },
  ];

  const [transactions, setTransactions] = useState<Transaction[]>(initial);

  const [formData, setFormData] = useState<Transaction>({
    id: 0,
    transactionId: "",
    dateTime: now,
    description: "",
    type: "DEBIT",
    amount: 0,
    balance: 0,
    status: "PENDING",
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [amountFilter, setAmountFilter] = useState("");

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchSearch =
        t.transactionId.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());

      const matchType = typeFilter === "ALL" ? true : t.type === typeFilter;

      const matchStatus =
        statusFilter === "ALL" ? true : t.status === statusFilter;

      const matchAmount =
        amountFilter === "" ? true : t.amount >= Number(amountFilter);

      return matchSearch && matchType && matchStatus && matchAmount;
    });
  }, [transactions, search, typeFilter, statusFilter, amountFilter]);

  const reset = () =>
    setFormData({
      id: 0,
      transactionId: "",
      dateTime: now,
      description: "",
      type: "DEBIT",
      amount: 0,
      balance: 0,
      status: "PENDING",
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "amount" ? Number(value) : value,
    });
  };

  const save = () => {
    if (formData.amount <= 0) {
      alert("Enter valid amount");
      return;
    }

    const txnId = "TXN" + Date.now();

    const newTransaction: Transaction = {
      ...formData,
      id: Date.now(),
      transactionId: txnId,
      type: "DEBIT",
      status: "SUCCESS",
      balance: transactions.length
        ? transactions[transactions.length - 1].balance -
          formData.amount
        : 100000 - formData.amount,
    };

    setTransactions([...transactions, newTransaction]);
    reset();
  };

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <div>
          <h2 className="fw-bold m-0">Transactions</h2>
          <small className="text-muted">
            Manage all your transactions
          </small>
        </div>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#transactionModal"
          onClick={reset}
        >
          + Make Payment
        </button>
      </div>

      {/* Filters */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="ALL">All Types</option>
            <option value="DEBIT">Debit</option>
            <option value="CREDIT">Credit</option>
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="SUCCESS">Success</option>
            <option value="FAILED">Failed</option>
            <option value="PENDING">Pending</option>
          </select>
        </div>

        <div className="col-md-3">
          <input
            type="number"
            className="form-control"
            placeholder="Min Amount"
            value={amountFilter}
            onChange={(e) => setAmountFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm">
        <div className="card-body table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.map((t) => (
                <tr key={t.id}>
                  <td>{t.transactionId}</td>
                  <td>{t.dateTime}</td>
                  <td>{t.description}</td>
                  <td>{t.type}</td>
                  <td>₹{t.amount}</td>
                  <td>₹{t.balance}</td>
                  <td><span
                      className={`badge ${
                        t.status === "SUCCESS"
                          ? "bg-success"
                          : t.status === "FAILED"
                          ? "bg-danger"
                          : "bg-warning"
                      }`}
                    >
                      {t.status}
                    </span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Make Payment Modal */}
      <div className="modal fade" id="transactionModal">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Make Payment</h5>
              <button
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
                <label className="form-label">From account *</label>
                <select className="form-select mb-2">
                  <option>
                    ACC1775230041420752 · Savings · ₹1,04,000.00
                  </option>
                </select>

                <label className="form-label mt-2">
                  To account (payee) *
                </label>
                <select
                  className="form-select mb-3"
                  name="description"
                  onChange={handleChange}
                  required
                >
                  <option value="">Select payee</option>
                  <option value="Transfer to Rahul">Rahul</option>
                  <option value="Transfer to Amit">Amit</option>
                </select>

                <div className="row">
                  <div className="col-md-6">
                    <label className="form-label">Amount *</label>
                    <input
                      type="number"
                      name="amount"
                      className="form-control"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">
                      Payment channel
                    </label>
                    <select className="form-select">
                      <option>Net banking</option>
                      <option>UPI</option>
                    </select>
                  </div>
                </div>

                <label className="form-label mt-3">
                  Remarks
                </label>
                <textarea
                  className="form-control mb-3"
                  placeholder="Note for your records"
                ></textarea>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                    type="button"
                  >
                    Cancel
                  </button>

                  <button
                    className="btn btn-primary"
                    data-bs-dismiss="modal"
                    type="submit"
                  >
                    Pay now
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