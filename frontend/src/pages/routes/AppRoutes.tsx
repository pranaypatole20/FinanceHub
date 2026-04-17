
import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../home/home";
import Login from "../login";
import About from "../about";
import CreateAccount from "../Register/createaccount";
import Support from "../support";
import Dashboard from "../../dashboard/dashboard";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/create-account" element={<CreateAccount />} />
      <Route path="/support" element={<Support />} />

      <Route path="/dashboard" element={<Dashboard />} />

    </Routes>
  );
};

export default AppRoutes;