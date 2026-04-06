import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ component: Component }) => {
  const isAuthenticated = true; // અહીં તમે તમારા Auth Logic (Firebase/Token) મૂકી શકો

  return isAuthenticated ? <Component /> : <Navigate to="/" />;
};

export default PrivateRoute;


