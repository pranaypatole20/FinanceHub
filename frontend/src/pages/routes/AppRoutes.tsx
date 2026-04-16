
import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../home/home";
import Login from "../login";
import About from "../about";
import CreateAccount from "../Register/createaccount";
import Support from "../support";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/create-account" element={<CreateAccount />} />
      <Route path="/support" element={<Support />} />
    </Routes>
  );
};

export default AppRoutes;