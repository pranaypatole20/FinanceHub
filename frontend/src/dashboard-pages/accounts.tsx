import { useEffect, useMemo, useState } from "react";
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

  const customerId = sessionStorage.getItem("customerId");

  const API_URL = "http://localhost:5000/api/v1/accounts";

  const [accounts, setAccounts] = useState<Account[]>([]);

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

  const [editing, setEditing] = useState(false);

  const [search, setSearch] = useState("");

  const [typeFilter] = useState("ALL");

  const [statusFilter] = useState("ALL");

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await fetch(
        `${API_URL}/customer/${customerId}`
      );

      const result = await response.json();

      if (response.ok) {
        const formatted = result.data.map((a: any) => ({
          id: a.account_id,
          name: "Customer",
          accountType: a.account_type,
          accountNumber: a.account_number,
          email: "",
          phone: "",
          pan: "",
          aadhaar: "",
          deposit: Number(a.available_balance),
          status: a.status,
          openingDate: a.created_at?.split("T")[0],
        }));

        setAccounts(formatted);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const filteredAccounts = useMemo(() => {
    return accounts.filter((a) => {
      const matchSearch =
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.accountNumber.toLowerCase().includes(search.toLowerCase());

      const matchType =
        typeFilter === "ALL"
          ? true
          : a.accountType === typeFilter;

      const matchStatus =
        statusFilter === "ALL"
          ? true
          : a.status === statusFilter;

      return matchSearch && matchType && matchStatus;
    });
  }, [accounts, search, typeFilter, statusFilter]);

  const totals = useMemo(
    () => ({
      count: filteredAccounts.length,
      balance: filteredAccounts.reduce(
        (sum, item) => sum + item.deposit,
        0
      ),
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
      [name]:
        name === "deposit"
          ? Number(value)
          : value,
    });
  };

  const save = async () => {
    try {
      if (editing) {
        const response = await fetch(
          `${API_URL}/${formData.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        if (!response.ok) {
          alert("Failed to update");
          return;
        }
      } else {
        const payload = {
          customer_id: customerId,
          accountType: formData.accountType,
          deposit: formData.deposit,
        };

        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          alert("Failed to create account");
          return;
        }
      }

      fetchAccounts();

      setEditing(false);

      reset();
    } catch (error) {
      console.error(error);

      alert("Backend connection failed");
    }
  };

  const edit = (account: Account) => {
    setFormData(account);

    setEditing(true);
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Accounts</h2>
          <small className="text-muted">
            Manage all your accounts
          </small>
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

      {/* SEARCH */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {/* CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p>Total Accounts</p>
            <h3>{totals.count}</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm">
            <p>Total Balance</p>
            <h3>
              ₹{totals.balance.toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Account No</th>
                  <th>Type</th>
                  <th>Balance</th>
                  <th>Status</th>
                  <th>Opening Date</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredAccounts.map((a) => (
                  <tr key={a.id}>
                    <td>{a.accountNumber}</td>

                    <td>{a.accountType}</td>

                    <td>
                      ₹{a.deposit.toLocaleString()}
                    </td>

                    <td>{a.status}</td>

                    <td>{a.openingDate}</td>

                    <td className="d-flex gap-2">
                      <button
                        className="btn btn-warning btn-sm"
                        data-bs-toggle="modal"
                        data-bs-target="#accountModal"
                        onClick={() => edit(a)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL */}
      <div
        className="modal fade"
        id="accountModal"
        tabIndex={-1}
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">
                {editing
                  ? "Edit Account"
                  : "Create Account"}
              </h5>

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

                <select
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleChange}
                  className="form-select mb-3"
                >
                  <option value="Savings">
                    Savings
                  </option>

                  <option value="Current">
                    Current
                  </option>

                  <option value="Salary">
                    Salary
                  </option>

                  <option value="FD">
                    FD
                  </option>
                </select>

                <input
                  type="number"
                  name="deposit"
                  placeholder="Deposit"
                  value={
                    formData.deposit === 0
                      ? ""
                      : formData.deposit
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
                  {editing
                    ? "Update Account"
                    : "Create Account"}
                </button>

              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}