import React from "react";
import LoginForm from "./loginform";

const Login: React.FC = () => {
  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="col-md-4">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;