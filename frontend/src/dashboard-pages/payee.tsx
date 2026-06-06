import React, { useEffect, useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

type Payee = {
  id: number;
  name: string;
  accountNumber: string;
  bankName: string;
  ifsc: string;
  addedOn: string;
  transferredAmount: number;
  status: "Active" | "Inactive";
  favorite: boolean;
};

export default function Payees() {
  const API_URL = "http://localhost:5000/api/v1/beneficiaries";
  const ACCOUNT_ID = 1;
  const today = new Date().toISOString().split("T")[0];


  const [payees, setPayees] = useState<Payee[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [viewPayee, setViewPayee] = useState<Payee | null>(null);
  const [editing, setEditing] = useState(false);

  const emptyForm = {
    id: 0,
    name: "",
    accountNumber: "",
    bankName: "",
    ifsc: "",
    addedOn: today,
    transferredAmount: 0,
    status: "Active" as "Active" | "Inactive",
    favorite: false,
  };

  const [form, setForm] = useState<Payee>(emptyForm);

  const fetchPayees = async () => {
  try {
    const response = await fetch(
      `${API_URL}/account/${ACCOUNT_ID}`
    );

    const result = await response.json();

    if (result.success) {
      const formattedData = result.data.map((item: any) => ({
        id: item.beneficiary_id,
        name: item.beneficiary_name,
        accountNumber: item.beneficiary_account_number,
        bankName: item.bank_name || "",
        ifsc: item.ifsc_code || "",
        addedOn: item.created_at
          ? item.created_at.split("T")[0]
          : today,
        transferredAmount: 0,
        status:
          item.status === "ACTIVE"
            ? "Active"
            : "Inactive",
        favorite: false,
      }));

      setPayees(formattedData);
    }
  } catch (error) {
    console.error(error); 
  }
  };

  useEffect(() => {
    fetchPayees();
  }, []);

  const summary = useMemo(
    () => ({
      total: payees.length,
      recent: payees.filter(
        (p) =>
          new Date(p.addedOn).getTime() >=
          Date.now() - 7 * 24 * 60 * 60 * 1000
      ).length,
      fav: payees.filter((p) => p.favorite).length,
    }),
    [payees]
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
          ? Number(value)
          : value,
    }));
  };

 const savePayee = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
      const payload = {
      account_id: ACCOUNT_ID,
      beneficiary_name: form.name,
      beneficiary_account_number: form.accountNumber,
      ifsc_code: form.ifsc.toUpperCase(),
      bank_name: form.bankName,
      nickname: form.name,
      transferred_amount: form.transferredAmount,
      status: "ACTIVE",
    };

    if (editing) {
      await fetch(`${API_URL}/${form.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    }

    await fetchPayees();

    setShowModal(false);
    setEditing(false);
    setForm(emptyForm);
  } catch (error) {
    console.error(error);
  }
};

  const editPayee = (payee: Payee) => {
    setForm(payee);
    setEditing(true);
    setShowModal(true);
  };

 const deletePayee = async (id: number) => {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    await fetchPayees();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="payees-page p-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0">Payees</h2>
          <small className="text-muted">Manage all payees</small>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setForm(emptyForm);
            setEditing(false);
            setShowModal(true);
          }}
        >
          + Add Payee
        </button>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Total Payees</p>
            <h3>{summary.total}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Recently Added</p>
            <h3>{summary.recent}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p className="mb-1">Favorite Payees</p>
            <h3>{summary.fav}</h3>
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
                  <th>Name</th>
                  <th>Account No</th>
                  <th>Bank & IFSC</th>
                  <th>Added On</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {payees.map((payee) => (
                  <tr key={payee.id}>
                    <td>{payee.name}</td>
                    <td>{payee.accountNumber}</td>
                    <td>
                      {payee.bankName}
                      <br />
                      <small>{payee.ifsc}</small>
                    </td>
                    <td>{payee.addedOn}</td>
                    <td>₹{payee.transferredAmount.toLocaleString()}</td>

                    <td>
                      <span
                        className={`badge ${
                          payee.status === "Active"
                            ? "bg-success"
                            : "bg-secondary"
                        }`}
                      >
                        {payee.status}
                      </span>
                    </td>

                    <td className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-sm btn-info"
                        onClick={() => setViewPayee(payee)}
                        data-bs-toggle="modal"
                        data-bs-target="#viewPayeeModal"
                      >
                        View
                      </button>

                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editPayee(payee)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deletePayee(payee.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {payees.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-4">
                      No payees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{editing ? "Edit Payee" : "Add Payee"}</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <form onSubmit={savePayee}>
                <div className="modal-body">
                  <input
                    className="form-control mb-2"
                    name="name"
                    placeholder="Payee Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    className="form-control mb-2"
                    name="accountNumber"
                    placeholder="Account Number"
                    value={form.accountNumber}
                    onChange={handleChange}
                    required
                  />

                  <input
                    className="form-control mb-2"
                    name="bankName"
                    placeholder="Bank Name"
                    value={form.bankName}
                    onChange={handleChange}
                    required
                  />

                  <input
                    className="form-control mb-2"
                    name="ifsc"
                    placeholder="IFSC Code"
                    value={form.ifsc}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="number"
                    className="form-control mb-2"
                    name="transferredAmount"
                    placeholder="Enter Amount"
                    value={
                      form.transferredAmount === 0
                        ? ""
                        : form.transferredAmount
                    }
                    onChange={handleChange}
                  />

                  <input
                    type="date"
                    className="form-control mb-2"
                    name="addedOn"
                    value={form.addedOn}
                    readOnly
                  />
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>

                  <button type="submit" className="btn btn-primary">
                    {editing ? "Update Payee" : "Save Payee"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      <div className="modal fade" id="viewPayeeModal" tabIndex={-1}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Payee Details</h5>

              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              {viewPayee && (
                <>
                  <p><strong>Name:</strong> {viewPayee.name}</p>
                  <p><strong>Account Number:</strong> {viewPayee.accountNumber}</p>
                  <p><strong>Bank:</strong> {viewPayee.bankName}</p>
                  <p><strong>IFSC:</strong> {viewPayee.ifsc}</p>
                  <p><strong>Added On:</strong> {viewPayee.addedOn}</p>
                  <p><strong>Amount:</strong> ₹{viewPayee.transferredAmount}</p>
                  <p><strong>Status:</strong> {viewPayee.status}</p>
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