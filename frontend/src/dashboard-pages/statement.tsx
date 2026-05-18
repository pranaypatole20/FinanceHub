import { useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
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
  const [activeTab, setActiveTab] = useState<"GENERAL" | "ADVANCED">("ADVANCED");

  const transactions: Transaction[] = [
    { id: 1, transactionId: "TXN1001", amount: 50000, type: "CREDIT", beneficiary: "Pranay", status: "SUCCESS", date: "2026-04-09" },
    { id: 2, transactionId: "TXN1002", amount: 1000, type: "DEBIT", beneficiary: "Varun", status: "SUCCESS", date: "2026-04-03" },
    { id: 3, transactionId: "TXN1003", amount: 2000, type: "CREDIT", beneficiary: "Rahul", status: "SUCCESS", date: "2026-03-15" },
    { id: 4, transactionId: "TXN1004", amount: 700, type: "DEBIT", beneficiary: "Amit", status: "SUCCESS", date: "2026-02-10" },
  ];

  /* GENERAL */
  const [monthsFilter, setMonthsFilter] = useState(3);

  const generalData = useMemo(() => {
    const past = new Date();
    past.setMonth(past.getMonth() - monthsFilter);
    return transactions.filter((t) => new Date(t.date) >= past);
  }, [transactions, monthsFilter]);

  /* ADVANCED */
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [type, setType] = useState("ALL");
  const [result, setResult] = useState<Transaction[]>(transactions);

  const generateStatement = () => {
    let data = [...transactions];

    if (fromDate && toDate) {
      data = data.filter(
        (t) =>
          new Date(t.date) >= new Date(fromDate) &&
          new Date(t.date) <= new Date(toDate)
      );
    }

    if (type !== "ALL") {
      data = data.filter((t) => t.type === type);
    }

    setResult(data);
  };

  const downloadFile = () => {
    if (!result.length) return alert("Generate statement first");
    alert("Downloading...");
  };

  const emailStatement = () => {
    if (!result.length) return alert("Generate statement first");
    alert("Email sent!");
  };

  const renderTable = (data: Transaction[]) => (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Beneficiary</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {data.map((t) => (
            <tr key={t.id}>
              <td>{t.transactionId}</td>
              <td>₹{t.amount.toLocaleString()}</td>

              <td>
                <span className={`badge ${t.type === "CREDIT" ? "credit-badge" : "debit-badge"}`}>
                  {t.type}
                </span>
              </td>

              <td>{t.beneficiary}</td>

              <td>
                <span className="badge status-badge">COMPLETED</span>
              </td>

              <td>
                {new Date(t.date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="container-fluid statements-page">
      <h3>Statements</h3>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "GENERAL" ? "active" : ""}
          onClick={() => setActiveTab("GENERAL")}
        >
          General
        </button>
        <button
          className={activeTab === "ADVANCED" ? "active" : ""}
          onClick={() => setActiveTab("ADVANCED")}
        >
          Advanced
        </button>
      </div>

      {/* GENERAL */}
      {activeTab === "GENERAL" && (
        <>
          <div className="filter-buttons">
            {[3, 6, 9].map((m) => (
              <button
                key={m}
                className={monthsFilter === m ? "active" : ""}
                onClick={() => setMonthsFilter(m)}
              >
                {m} Months
              </button>
            ))}
          </div>

          <div className="card">{renderTable(generalData)}</div>
        </>
      )}

      {/* ADVANCED */}
      {activeTab === "ADVANCED" && (
        <>
          <div className="filters">
            <select>
              <option>Savings · ACC177523004</option>
            </select>

            <input type="date" onChange={(e) => setFromDate(e.target.value)} />
            <input type="date" onChange={(e) => setToDate(e.target.value)} />

            <select>
              <option>PDF</option>
            </select>

            <select onChange={(e) => setType(e.target.value)}>
              <option value="ALL">All</option>
              <option value="CREDIT">Credit</option>
              <option value="DEBIT">Debit</option>
            </select>

            <button className="btn-success" onClick={downloadFile}>
              Download
            </button>

            <button className="btn-secondary" onClick={emailStatement}>
              Email
            </button>

            <button className="btn-primary" onClick={generateStatement}>
              Generate Statement
            </button>
          </div>

          <div className="card">{renderTable(result)}</div>
        </>
      )}
    </div>
  );
}