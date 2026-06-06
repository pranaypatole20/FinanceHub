import { useEffect, useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style/transaction.css";

interface Transaction {
  transaction_id: number;
  beneficiary_name: string;
  beneficiary_account_number: string;
  amount: number;
  transaction_type: string;
  status: string;
  payment_channel: string;
  remarks: string;
  created_at: string;
}

interface Account {
  account_id: number;
  account_number: string;
  account_type: string;
  available_balance: number;
  status: string;
}

interface Beneficiary {
  beneficiary_id: number;
  beneficiary_name: string;
  beneficiary_account_number: string;
}

export default function Transactions() {
  const customerId = Number(sessionStorage.getItem("customerId"));

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);

  const [loading, setLoading] = useState(false);

  const [selectedAccount, setSelectedAccount] = useState("");
  const [selectedPayee, setSelectedPayee] = useState("");
  const [amount, setAmount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [paymentChannel, setPaymentChannel] =
    useState("NETBANKING");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [amountFilter, setAmountFilter] = useState("");

  useEffect(() => {
    fetchTransactions();
    fetchAccounts();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/v1/transactions/${customerId}`
      );

      const result = await response.json();

      if (result.success) {
        setTransactions(result.data);
      }
    } catch (error) {
      console.error("Transaction fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAccounts = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/accounts/customer/${customerId}`
      );

      const result = await response.json();

      if (result.success) {
        setAccounts(result.data);

        if (result.data.length > 0) {
          const activeAccount =
            result.data.find(
              (acc: Account) => acc.status === "ACTIVE"
            ) || result.data[0];

          setSelectedAccount(String(activeAccount.account_id));

          fetchBeneficiaries(activeAccount.account_id);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const fetchBeneficiaries = async (accountId: number | string) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/beneficiaries/account/${accountId}`
      );

      const result = await response.json();

      if (result.success) {
        setBeneficiaries(result.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handlePayment = async () => {
    if (!selectedAccount) {
      alert("Select account");
      return;
    }

    if (!selectedPayee) {
      alert("Select payee");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      alert("Enter valid amount");
      return;
    }

    try {
      const payload = {
        customer_id: customerId,
        from_account_id: Number(selectedAccount),
        beneficiary_id: Number(selectedPayee),
        amount: Number(amount),
        currency_code: "INR",
        transaction_type: "Debit",
        payment_channel: paymentChannel,
        remarks,
      };

      const response = await fetch(
        "http://localhost:5000/api/v1/transactions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Payment Successful");

        setAmount("");
        setRemarks("");
        setSelectedPayee("");

        // Refresh lists
        await fetchTransactions();
        await fetchAccounts();
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error(error);
      alert("Payment Failed");
    }
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const searchText = search.toLowerCase();

      const matchSearch =
        (t.beneficiary_name || "")
          .toLowerCase()
          .includes(searchText) ||
        (t.remarks || "")
          .toLowerCase()
          .includes(searchText);

      const matchType =
        typeFilter === "ALL"
          ? true
          : t.transaction_type.toUpperCase() ===
            typeFilter;

      const matchStatus =
        statusFilter === "ALL"
          ? true
          : t.status.toUpperCase() === statusFilter;

      const matchAmount =
        amountFilter === ""
          ? true
          : Number(t.amount) >= Number(amountFilter);

      return (
        matchSearch &&
        matchType &&
        matchStatus &&
        matchAmount
      );
    });
  }, [
    transactions,
    search,
    typeFilter,
    statusFilter,
    amountFilter,
  ]);

  return (
    <div className="container-fluid p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Transactions</h2>
          <p className="text-muted">
            Manage all your transactions
          </p>
        </div>

        <button
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#transactionModal"
        >
          + Make Payment
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value)
            }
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
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <option value="ALL">All Status</option>
            <option value="COMPLETED">
              Completed
            </option>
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
            onChange={(e) =>
              setAmountFilter(e.target.value)
            }
          />
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Beneficiary</th>
                <th>Beneficiary Account</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Status</th>
                <th>Channel</th>
                <th>Remarks</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={9} className="text-center">
                    Loading...
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((t) => (
                  <tr key={t.transaction_id}>
                    <td>{t.transaction_id}</td>

                    <td>{new Date(t.created_at).toLocaleString()}</td>

                    <td>{t.beneficiary_name}</td>

                    <td>{t.beneficiary_account_number}</td>

                    <td>₹{t.amount}</td>

                    <td>{t.transaction_type}</td>

                    <td>
                      <span
                        className={`badge ${
                          t.status === "COMPLETED"
                            ? "bg-success"
                            : t.status === "FAILED"
                            ? "bg-danger"
                            : "bg-warning"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>

                    <td>{t.payment_channel}</td>

                    <td>{t.remarks}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div
        className="modal fade"
        id="transactionModal"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Make Payment
              </h5>

              <button
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>

            <div className="modal-body">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePayment();
                }}
              >
                <label className="form-label">
                  From Account
                </label>

                <select
                  className="form-select mb-3"
                  value={selectedAccount}
                  onChange={(e) => {
                    const accountId = e.target.value;

                    setSelectedAccount(accountId);

                    setSelectedPayee("");

                    fetchBeneficiaries(Number(accountId));
                  }}
                >
                  <option value="">
                    Select Account
                  </option>

                  {accounts.map((acc) => (
                    <option
                      key={acc.account_id}
                      value={acc.account_id}
                    >
                      {acc.account_number} •{" "}
                      {acc.account_type} • ₹
                      {acc.available_balance}
                    </option>
                  ))}
                </select>

                <label className="form-label">
                  Payee
                </label>

                <select
                  className="form-select mb-3"
                  value={selectedPayee}
                  onChange={(e) =>
                    setSelectedPayee(
                      e.target.value
                    )
                  }
                  required
                >
                  <option value="">
                    {beneficiaries.length > 0
                      ? "Select Payee"
                      : "No payees available"}
                  </option>

                  {beneficiaries.map((p) => (
                    <option
                      key={p.beneficiary_id}
                      value={p.beneficiary_id}
                    >
                      {p.beneficiary_name} • {p.beneficiary_account_number}
                    </option>
                  ))}
                </select>

                <label className="form-label">
                  Amount
                </label>

                <input
                  type="number"
                  className="form-control mb-3"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  required
                />

                <label className="form-label">
                  Payment Channel
                </label>

                <select
                  className="form-select mb-3"
                  value={paymentChannel}
                  onChange={(e) =>
                    setPaymentChannel(
                      e.target.value
                    )
                  }
                >
                  <option value="NETBANKING">
                    Net Banking
                  </option>
                  <option value="MOBILE">
                    Mobile
                  </option>
                  <option value="BRANCH">
                    Branch
                  </option>
                </select>

                <label className="form-label">
                  Remarks
                </label>

                <textarea
                  className="form-control mb-3"
                  value={remarks}
                  onChange={(e) =>
                    setRemarks(e.target.value)
                  }
                />

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Pay Now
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