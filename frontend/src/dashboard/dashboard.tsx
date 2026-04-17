import "bootstrap/dist/css/bootstrap.min.css";
import "../style/dashboard.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
 
const navigate = useNavigate();

return (
    <div className="container-fluid p-0 dashboard-container">
      <div className="row min-vh-100">
        {/* Sidebar */}
        <aside className="col-md-3 col-lg-2 sidebar p-0">

       {/* Mobile Top Bar */}
        <div className="d-md-none p-3 border-bottom mobile-topbar">
        <div className="d-flex justify-content-between align-items-center">
            <h3 className="logo m-0">Smart Bank</h3>

            <div className="d-flex align-items-center gap-2">
                {/* Toggle third */}
                <button
                className="navbar-toggler bg-white px-2 py-1 rounded border-0"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#sidebarMenu"
                aria-controls="sidebarMenu"
                aria-expanded="false"
                aria-label="Toggle navigation"
                >
                ☰
                </button>

                {/* Profile P first */}
                <div className="mobile-avatar">P</div>

                {/* Logout second */}
                <button className="btn btn-light btn-sm mobile-logout"
                onClick={() => navigate("/login")}>
                Logout
                </button>
            </div>
            </div>
        </div>

        {/* Sidebar Content */}
        <div
          className="collapse d-md-block sidebar-inner p-4"
          id="sidebarMenu"
        >
          <h1 className="logo d-none d-md-block mb-4">Smart Bank</h1>

          <nav className="nav flex-column gap-2">
            <button className="btn menu-item active">Dashboard</button>
            <button className="btn menu-item">Accounts</button>
            <button className="btn menu-item">Loans</button>
            <button className="btn menu-item">Payees</button>
            <button className="btn menu-item">Transactions</button>
            <button className="btn menu-item">Statements</button>
            <button className="btn menu-item">Settings</button>
          </nav>

          {/* Desktop Only Profile */}
          <div className="d-none d-md-block mt-4">
            <div className="profile-box text-center">
              <div className="avatar mx-auto mb-3">P</div>
              <h5>Pranay Patole</h5>
              <p className="small">pranay@gmail.com</p>
              <button className="btn btn-light w-100 logout-btn"
               onClick={() => navigate("/login")}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

        {/* Main Content */}
        <main className="col-md-9 col-lg-10 p-4 main-content">
          {/* Header */}
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
            <div>
              <h2 className="fw-bold">Welcome back, Pranay Patole</h2>
              <p className="text-muted">
                Here is your latest financial overview.
              </p>
            </div>

            <div className="d-flex gap-2 flex-wrap">
            <div className="dropdown">
                <button className="btn btn-outline-primary dropdown-toggle"
                type="button"
                id="managePayeeDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                Manage Payee
              </button>
                <ul className="dropdown-menu" aria-labelledby="managePayeeDropdown">
                    <li><a className="dropdown-item" href="#">Add Payee</a></li>
                    <li><a className="dropdown-item" href="#">Edit Payee</a></li>
                    <li><a className="dropdown-item" href="#">Delete Payee</a></li>
                </ul>
            </div>
            
            <div>
                <button className="btn btn-outline-primary dropdown-toggle"
                type="button"
                id="transactionDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false">
                Transactions
              </button>
                <ul className="dropdown-menu" aria-labelledby="transactionDropdown" >
                    <li><a className="dropdown-item" href="#">View Transactions</a></li>
                    <li><a className="dropdown-item" href="#">Download Statments</a></li>
                </ul>
            </div>
              
            <button className="btn btn-outline-primary">
                Loans
            </button>
              
            </div>
          </div>

          {/* Cards */}
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card-box">
                <p>Total Accounts</p>
                <h3>1</h3>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card-box">
                <p>Active Loans</p>
                <h3>1</h3>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card-box">
                <p>KYC Status</p>
                <h3 className="text-success">Verified</h3>
              </div>
            </div>
          </div>

          {/* Middle */}
          <div className="row g-3 mb-4">
            <div className="col-lg-8">
              <div className="content-box">
                <h4 className="mb-3">Accounts</h4>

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
                      <tr>
                        <td>ACC1775230041420752</td>
                        <td>Savings</td>
                        <td>₹1,00,000</td>
                        <td className="text-success fw-bold">ACTIVE</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="content-box">
                <h4>Loan Details</h4>
                <p><strong>Type:</strong> Personal</p>
                <p><strong>Status:</strong> Disbursed</p>
                <p><strong>Principal:</strong> ₹1,00,000</p>
                <p><strong>Rate:</strong> 11% p.a.</p>
                <p><strong>Tenure:</strong> 12 months</p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="row g-3">
            <div className="col-lg-8">
              <div className="content-box">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> Pranay Patole</p>
                <p><strong>Email:</strong> pranay@gmail.com</p>
                <p><strong>Mobile:</strong> 9096666666</p>
                <p><strong>Status:</strong> Active</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="content-box">
                <h4>More Details</h4>
                <p><strong>PAN:</strong> ASSSF52123D</p>
                <p><strong>Type:</strong> Individual</p>
                <p><strong>Risk:</strong> Low</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;