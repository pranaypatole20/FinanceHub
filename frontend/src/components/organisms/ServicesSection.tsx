import { useState } from "react"

type ServiceCategory = 
    | "Accounts"
    | "Deposits"
    | "Cards"
    | "Loans"
    | "Investments";

    const ServicesSection: React.FC = () => {
        const [activeTab, setActiveTab] =
            useState<ServiceCategory>("Accounts");


    const servicesData: Record<ServiceCategory, string[]> = {
        Accounts: [
            "Savings Account",
            "Current Account",
            "Salary Account",
            "Business Account"],
        Deposits: ["Fixed Deposits", "Recurring Deposist"],
        Cards: ["Credit Card", "Debit Card"],
        Loans: ["Personal Loan", "Home Loan", "Car Loan"],
        Investments: ["Mutual Funds", "Insurance ", "Stocks"]
    };

        return(
            <div className="container-fluid py-5 text-center services-section">
                <h2 className="md-4">Our Services</h2>
                
                {/* Tabs  */}
                <ul className="nav nav-tabs justify-content-center mt-4">
                    {Object.keys(servicesData).map((tab) => (
                        <li className="nav-item" key={tab}>
                            <button 
                            className={`nav-link ${
                                activeTab === tab ? "active" : ""
                            }`}
                            onClick={() =>
                                setActiveTab(tab as ServiceCategory)
                            }>
                                {tab}
                            </button>
                        </li>
                    ))}
                </ul>

                {/* Cards */}
                <div className="row g-4 justify-content-center">
                    {servicesData[activeTab].map((item, index) => (
                        <div
                            className="col-12 col-sm-6 col-md-4 col-lg-3"
                            key={index}
                        >
                            <div className="card h-100 shadow border-0 p-4">
                            <h5>{item}</h5>
                            <p className="text-muted">
                                Explore more about {item}
                            </p>
                            <button className="btn btn-primary mt-auto">
                                Know More
                            </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
};
export default ServicesSection