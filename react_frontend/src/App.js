import React from "react";
//import './App.css'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import MasterLayout from "./layouts/admin/MasterLayout";
import Home from "./components/frontend/Home";
import Login from "./components/frontend/auth/Login";
import Register from "./components/frontend/auth/Register";
import axios from "axios";
import AdminPrivateRoute from "./AdminPrivateRoute";
import UserPrivateRoute from "./UserPrivateRoute";
import Page403 from "./errors/Page403";
import Page404 from "./errors/Page404";
import POS from "./components/frontend/POS";
import ViewProduct from "./components/admin/product/ViewProduct";
import ViewCategory from "./components/admin/category/ViewCategory";
import UserDashboard from "./components/frontend/UserDashboard";

axios.defaults.baseURL = "http://localhost:8000";
axios.defaults.headers.post["Content-Type"] = "application/json";
axios.defaults.headers.post["Accept"] = "application/json";
axios.defaults.withCredentials = true;

axios.interceptors.request.use(function (config) {
  const token = localStorage.getItem("auth_token");
  config.headers.Authorization = token ? `Bearer ${token}` : "";
  return config;
});

function App() {
  const isAuthenticated = !!localStorage.getItem("auth_token");
  return (
    <Router>
      <Routes>
        {/*<Route exact path="/" element={isAuthenticated ? <Navigate to="/home" replace /> : <Navigate to="/login" replace/>}/>*/}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route exact path="/403" element={<Page403 />} />
        <Route exact path="/404" element={<Page404 />} />
        
        <Route exact path="/user-dashboard" element={
          <UserPrivateRoute><UserDashboard /></UserPrivateRoute>
        } />
        <Route exact path="/pos" element={<POS />} />
        <Route exact path="/view-product" element={<ViewProduct />} />
        <Route exact path="/view-category" element={<ViewCategory />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/*<Route
              path="/login"
              element={!isAuthenticated ? <Login /> : <Navigate to="/home" replace />}
              />
            <Route
              path="/register"
              element={!isAuthenticated ? <Register /> : <Navigate to="/" replace />}
              />*/}
        <Route
          path="/admin/*"
          element={
            <AdminPrivateRoute>
              <MasterLayout />
            </AdminPrivateRoute>
          }
        />

        <Route
          path="/home/*"
          element={
            <UserPrivateRoute>
              <Home />
            </UserPrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
