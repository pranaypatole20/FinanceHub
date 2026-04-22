import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style/setting.css";

export default function Settings() {
  // Profile State
  const [profile, setProfile] = useState({
    name: "Pranay",
    email: "pranay@gmail.com",
    mobile: "9876543210",
    address: "Hyderabad, India",
    language: "English",
  });

  // Security State
  const [twoFA, setTwoFA] = useState(false);

  // Notifications State
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  // Device + Login Activity (Dummy Data)
  const devices = [
    { id: 1, device: "Windows PC", location: "Hyderabad", status: "Active" },
    { id: 2, device: "Mobile - Android", location: "Mumbai", status: "Logged Out" },
  ];

  const loginActivity = [
    { id: 1, date: "2026-04-20", device: "Chrome - Windows", location: "Hyderabad" },
    { id: 2, date: "2026-04-18", device: "Mobile App", location: "Pune" },
  ];

  // Handlers
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="container-fluid settings-page">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Settings</h2>
          <small>Manage your account preferences</small>
        </div>
      </div>

      {/* PROFILE SECTION */}
      <div className="card mb-4 p-4 shadow-sm">
        <h4 className="mb-3">Profile & Personalization</h4>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Mobile</label>
            <input
              type="text"
              name="mobile"
              value={profile.mobile}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={profile.address}
              onChange={handleProfileChange}
              className="form-control"
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Language</label>
            <select
              name="language"
              value={profile.language}
              onChange={handleProfileChange}
              className="form-control"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Telugu</option>
            </select>
          </div>

          <div className="col-md-6 mb-3">
            <label>Profile Picture</label>
            <input type="file" className="form-control" />
          </div>
        </div>

        <button className="btn btn-primary mt-2">Save Profile</button>
      </div>

      {/* SECURITY SECTION */}
      <div className="card mb-4 p-4 shadow-sm">
        <h4 className="mb-3">Security & Privacy</h4>

        <div className="mb-3">
          <label>Change Password</label>
          <input type="password" placeholder="New Password" className="form-control mb-2" />
          <input type="password" placeholder="Confirm Password" className="form-control" />
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={twoFA}
            onChange={() => setTwoFA(!twoFA)}
          />
          <label className="form-check-label">Enable Two-Factor Authentication (2FA)</label>
        </div>

        {/* Login Activity */}
        <h5 className="mt-4">Login Activity</h5>
        <table className="table table-bordered mt-2">
          <thead>
            <tr>
              <th>Date</th>
              <th>Device</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {loginActivity.map((log) => (
              <tr key={log.id}>
                <td>{log.date}</td>
                <td>{log.device}</td>
                <td>{log.location}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Devices */}
        <h5 className="mt-4">Manage Devices</h5>
        <table className="table table-bordered mt-2">
          <thead>
            <tr>
              <th>Device</th>
              <th>Location</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => (
              <tr key={device.id}>
                <td>{device.device}</td>
                <td>{device.location}</td>
                <td>{device.status}</td>
                <td>
                  <button className="btn btn-danger btn-sm">Logout</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="btn btn-primary mt-3">Update Security</button>
      </div>

      {/* NOTIFICATIONS SECTION */}
      <div className="card mb-4 p-4 shadow-sm">
        <h4 className="mb-3">Notifications</h4>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={emailAlerts}
            onChange={() => setEmailAlerts(!emailAlerts)}
          />
          <label className="form-check-label">
            Email Alerts (Transaction Updates)
          </label>
        </div>

        <div className="form-check form-switch mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={pushNotifications}
            onChange={() => setPushNotifications(!pushNotifications)}
          />
          <label className="form-check-label">
            Push Notifications (Loans & Statements)
          </label>
        </div>

        <button className="btn btn-primary">Save Notifications</button>
      </div>
    </div>
  );
}