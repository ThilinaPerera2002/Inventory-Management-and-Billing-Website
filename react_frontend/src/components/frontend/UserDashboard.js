import axios from "axios";
import React, { useEffect, useState } from "react";
//import {AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function UserDashboard() {
    const [lowStock, setLowStock] = useState([]);
    const [bills, setBills] = useState([]);
    const [totalProducts, setTotalProducts] = useState(0);
    //const [totalUsers, setTotalUsers] = useState(0);
    const [todayBills, setTodayBills] = useState(0);
    const [todayProfit, setTodayProfit]=useState();

    //const [data, setData] = useState([]);
    
    //const [data2, setData2] = useState([]);


  //Low stock Table
    useEffect(() => {
        //const token = localStorage.getItem("token");
        axios.get("/api/low-stock") 
        //{headers: { Authorization: `Bearer ${token}` },})
        .then((res) => setLowStock(res.data));
    }, []);


  //Recent Bill Table
    useEffect(() => {
        axios.get('/api/recent-bills').then(res => {
            if (res.data.status === 200) {
                setBills(res.data.bills);
            }
        }).catch(err => console.error('Error loading recent bills:', err));
    }, []);


    //All Product
    useEffect(() => {
        axios.get('/api/all-products')
        .then((res) => setTotalProducts(res.data.total_products));
    }, []);

  //All Users
    /*useEffect(() => {
        axios.get('/api/all-users')
        .then((res) => setTotalUsers(res.data.total_users));
    }, []);*/

  //Today Bills
    useEffect(() => {
        axios.get('/api/today-bills')
        .then((res) => setTodayBills(res.data.today_bill_count));
    }, []);

  //today sales profit
    useEffect(() => {
        axios.get('/api/today-profit').then(res => {
            if (res.data.status === 200) {
                setTodayProfit(res.data.today_profit);
            }
        });
    }, []);

    /*bar chart
    useEffect(() => {
        axios.get('/api/report/category-wise-sales').then(res => {
        if (res.status === 200) {
            setData(res.data.data);
        }
        });
    }, []);*/
    
      /*area chart
    useEffect(() => {
        axios.get('/api/sales-over-time')
        .then(res => setData2(res.data))
        .catch(err => console.error(err));
    }, []);*/


    
    return (
            <>
                <main>
                    <div className="container-fluid px-4">
                        <h3 className="mt-2 mb-3">Cashier Dashboard</h3>
                        <div className="row">
                                {/* Total Product */}
                                <div className="col-xl-3 col-md-6 mb-4">
                                    <div className="card shadow border-0 text-white" style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}>
                                    <div className="card-body fs-6 fw-bold">📦 Total Products</div>
                                    <div className="card-footer d-flex align-items-center justify-content-between">
                                        <a className="small text-white text-decoration-none stretched-link fw-semibold" href="/admin/view-product">
                                        {totalProducts} in Stock
                                        </a>
                                        <i className="fas fa-box-open small"></i>
                                    </div>
                                    </div>
                                </div>

                                {/* Low Stock */}
                                <div className="col-xl-3 col-md-6 mb-4">
                                    <div className="card shadow border-0 text-white" style={{ background: "linear-gradient(135deg, #ff6a00, #ee0979)" }}>
                                    <div className="card-body fs-6 fw-bold">⚠️ Low Stock</div>
                                    <div className="card-footer d-flex align-items-center justify-content-between">
                                        <a className="small text-white text-decoration-none stretched-link fw-semibold" href="#Tables">
                                        {lowStock.length} Need Restock
                                        </a>
                                        <i className="fas fa-exclamation-triangle small"></i>
                                    </div>
                                    </div>
                                </div>

                                {/* Today Sales */}
                                <div className="col-xl-3 col-md-6 mb-4">
                                    <div className="card shadow border-0 text-white" style={{ background: "linear-gradient(135deg, #00c9ff, #92fe9d)" }}>
                                    <div className="card-body fs-6 fw-bold">💰 Today Sales</div>
                                    <div className="card-footer d-flex align-items-center justify-content-between">
                                        <a className="small text-white text-decoration-none stretched-link fw-semibold" href="#Tables">
                                        {todayBills} Bills Today
                                        </a>
                                        <i className="fas fa-cash-register small"></i>
                                    </div>
                                    </div>
                                </div>

                                {/* Today Profit */}
                                <div className="col-xl-3 col-md-6 mb-4">
                                    <div className="card shadow border-0 text-white" style={{ background: "linear-gradient(135deg, #f7971e, #ffd200)" }}>
                                    <div className="card-body fs-6 fw-bold">📈 Today Profit</div>
                                    <div className="card-footer d-flex align-items-center justify-content-between">
                                        <a className="small text-white text-decoration-none stretched-link fw-semibold" href="/admin/report">
                                        Rs: {todayProfit}
                                        </a>
                                        <i className="fas fa-chart-line small"></i>
                                    </div>
                                    </div>
                                </div>
                                </div>
                        {/*<div className="row">
                            <div className="col-xl-6">
                                <div className="card mb-4">
                                    <div className="card-header">
                                        <i className="fas fa-chart-area me-3"></i>
                                            Sales Over Time Area chart
                                    </div>
                                    <div className="card-body">
                                        <div style={{ width: '100%', height: 250 }}>
                                            <ResponsiveContainer>
                                            <AreaChart data={data2}>
                                        
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="date" />
                                            <YAxis />
                                            <Tooltip />
                                            <Area type="monotone" dataKey="total_sales" stroke="black" fill="#8884d8" />
                                            </AreaChart>
                                            </ResponsiveContainer>
                                            </div>
                                        </div>
                                </div>
                            </div>
                            <div className="col-xl-6">
                                <div className="card mb-4">
                                    <div className="card-header">
                                        <i className="fas fa-chart-bar me-3"></i>
                                            Category-Wise Sales Bar Chart
                                    </div>
                                    <div className="card-body">
                                        <div style={{ width: '100%', height: 250 }}>
                                            <ResponsiveContainer>
                                            <BarChart data={data}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="category" />
                                            <YAxis />
                                            <Tooltip />
                                            <Bar  dataKey="total_sales" fill="#8884d8" stroke="black"/>
                                            </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div></div>
                            </div>
                        </div>*/}
                        <div className="card mb-4" id="Tables">
                            <div className="card-header">
                                <i className="fas fa-table me-1"></i>
                                Data Table
                            </div>
                            <div className="card-body">
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <div className="card-header bg-dark-subtle">📦 Recent Orders</div>
                                        <table className="table table-hover border">
                                        <thead className="">
                                            <tr>
                                            <th>#</th>
                                            <th>Customer</th>
                                            <th>Total</th>
                                            <th>Items</th>
                                            <th>Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bills.length > 0 ? bills.map((bill, index) => (
                                                <tr key={bill.id}>
                                                <td>{index + 1}</td>
                                                <td>{bill.customer_name}</td>
                                                <td>Rs. {bill.total}</td>
                                                <td>
                                                    <ul className="mb-0">
                                                    {bill.items.map((item) => (
                                                        <li key={item.id}>
                                                        {item.product?.name ?? 'N/A'} x {item.quantity}
                                                        </li>
                                                    ))}
                                                    </ul>
                                                </td>
                                                <td>{new Date(bill.created_at).toLocaleString()}</td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                <td colSpan="5" className="text-center">No recent bills found</td>
                                                </tr>
                                            )}

                                        </tbody>
                                        </table>
                                    </div>

                                    <div className="col-md-6" >
                                        <div className="card-header bg-dark-subtle">📉 Low Stock Items</div>
                                        <table className="table table-hover border">
                                        <thead className="">
                                            <tr>
                                            <th>Name</th>
                                            <th className="text-center">Quantity</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {lowStock.map((item) => (
                                            <tr key={item.id}>
                                                <td>{item.name}</td>
                                                <td className="text-center" style={{ color: "red" }}>{item.qty}</td>
                                            </tr>
                                            ))}
                                        </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                
            </>
    );
}

export default UserDashboard;
