import React, { useState } from "react";
import axios from "axios";
import swal from 'sweetalert';
import { useNavigate } from "react-router-dom";
import { useEffect } from 'react';

function Login() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const [loginInput, setLogin] = useState({
        email: '',
        password: '',
        error_list: [],
    });

    const handleInput = (e) => {
        e.persist();
        setLogin({ ...loginInput, [e.target.name]: e.target.value });
    }

    const loginSubmit = (e) => {
        e.preventDefault();

        const data = {
            email: loginInput.email,
            password: loginInput.password,
        }

        axios.get('/sanctum/csrf-cookie').then(response => {
            axios.post('/api/login', data).then(res => {
                if (res.data.status === 200) {
                    localStorage.setItem('auth_token', res.data.token);
                    localStorage.setItem('auth_name', res.data.username);
                    localStorage.setItem('auth_role', res.data.role);
                    swal("Success", res.data.message, "success");
                    if (res.data.role === 'admin') {
                        navigate('/admin/dashboard');
                    }
                    else {
                        navigate('/home/user-dashboard');
                    }

                }
                else if (res.data.status === 401) {
                    swal("Warning", res.data.message, "warning");
                }
                else {
                    setLogin({ ...loginInput, error_list: res.data.validation_errors });
                }
            });
        });
    }

    useEffect(() => {
        const token = localStorage.getItem('auth_token');
        const role = localStorage.getItem('auth_role');
        if (token) {
            if (role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/home/user-dashboard');
            }
        }
    }, []);

    return (
        <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100" style={{ background: 'linear-gradient(to bottom, #3498db, #2ecc71)' }}>
            <div className="card shadow-lg border-0 rounded-4" style={{ maxWidth: '400px', width: '100%', backgroundColor: '#f9f9f9' }}>
                <div className="card-body p-5">
                    <h2 className="text-center" style={{ color: '#3498db' }}>LOG IN</h2>
                    <form onSubmit={loginSubmit}>
                        <div className="form-group mb-3">
                            <label className="mb-2" style={{ color: '#666' }}>E-mail</label>
                            <input
                                className="form-control border-0 border-bottom rounded-0"
                                type="email"
                                name="email"
                                onChange={handleInput}
                                value={loginInput.email}
                                style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #3498db' }}
                            />
                            <small className="text-danger">{loginInput.error_list.email}</small>
                        </div>
                        <div className="form-group mb-3">
                            <label className="mb-2" style={{ color: '#666' }}>Password</label>
                            <div className="input-group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    className="form-control border-0 border-bottom rounded-0"
                                    onChange={handleInput}
                                    value={loginInput.password}
                                    style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #3498db' }}
                                />
                                <span
                                    className="input-group-text border-0"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ cursor: "pointer", backgroundColor: '#f9f9f9' }}
                                >
                                    <i className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                </span>
                            </div>
                            <small className="text-danger">{loginInput.error_list.password}</small>
                        </div>
                        <div className="form-group mb-3 text-center">
                            <button type="submit" className="btn btn-primary w-100 rounded-pill" style={{ backgroundColor: '#3498db', border: 'none' }}>
                                Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;