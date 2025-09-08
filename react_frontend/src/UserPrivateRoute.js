import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import swal from "sweetalert";

function UserPrivateRoute({ children }) {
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

    //Both user and admin can access
    if (role !== "user" && role !== "admin") {
      swal("Access Denied", "You are not authorized", "warning");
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
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" style={{ width: '4rem', height: '4rem' }}></div>
      </div>
    );
  }

  return authenticated ? children : <Navigate to="/login" replace />;
}

export default UserPrivateRoute;
