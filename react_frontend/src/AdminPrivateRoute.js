import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";

function AdminPrivateRoute({ children }) {
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    const role = localStorage.getItem("auth_role");

    if (!token) {
      navigate("/login");
      return;
    }

    if (role !== "admin") {
      swal("Access Denied", "Only admins can access this area", "warning");
      navigate("/403");
      return;
    }

    axios.get(`/api/checkingAuthenticated`)
      .then(res => {
        if (res.status === 200) {
          setAuthenticated(true);
        }
        setLoading(false);
      })
      .catch(err => {
        swal("Unauthorized", "Please login again", "warning");
        navigate("/login");
        setLoading(false);
      });

    return () => setAuthenticated(false);
  }, [navigate]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-info" style={{ width: '5rem', height: '5rem' }}></div>
      </div>
    );
  }

  return authenticated ? children : <Navigate to="/login" replace />;
}

export default AdminPrivateRoute;
