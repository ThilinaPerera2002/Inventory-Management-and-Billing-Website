import react from "react";
import Navbar from './Navbar';
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import '../../assets/admin/css/styles.css';
import '../../assets/admin/js/scripts';
import routes from "../../routes/routes";
import POS from "../../components/frontend/POS";

import { Route, Routes, Navigate } from "react-router-dom";
import ViewCategory from "../../components/admin/category/ViewCategory";
import ViewProduct from "../../components/admin/product/ViewProduct";
import UserDashboard from "../../components/frontend/UserDashboard";

const UserMasterLayout = () => {

    return(
        <div className="sb-nav-fixed">
            <Navbar/>
            <div id="layoutSidenav">

                <div id="layoutSidenav_nav">
                    <Sidebar/>
                </div>
                <div id="layoutSidenav_content">
                        <main>

                            <Routes>
                                {routes.map((route,idx) => route.element ?(
                                            <Route key={idx} path={route.path} element={route.element} />
                                        ):null
                                    )}
                                <Route path='/' element={<Navigate to="/home" replace />}/>
                                <Route path='userdashboard' element={<UserDashboard/>}/>
                                <Route path='view-category' element={<ViewCategory/>}/>
                                <Route path='view-product' element={<ViewProduct/>}/>
                                <Route path='pos' element={<POS/>} />
                            </Routes>

                        </main>
                        <Footer/>
                </div>

            </div>
        </div>

);
}

export default UserMasterLayout;




/*import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import POS from '../../components/frontend/POS'
import NavbarPublic from './frontend/NavbarPublic'
import ViewCategory from '../../components/admin/category/ViewCategory'
import ViewProduct from '../../components/admin/product/ViewProduct'
import SidebarPublic from './frontend/SidebarPublic'
import routes from "../../routes/routes";

function UserMasterLayout() {
    return (
    <div className='sb-nav-fixed'>
        <NavbarPublic/>
        <div id='layoutSidenav'>
            <div id='layoutSidenav_nav'>
                <SidebarPublic/>
            </div>
            <div id='layoutSidenav_content'>
                <main>
                    <Routes>
                        {routes.map((route,idx) => route.element ?(
                                    <Route key={idx} path={route.path} element={<route.element />} />
                                ):null
                            )}
                        <Route path='/pos' element={<POS/>}/>
                        <Route path='/' element={<Navigate to="/home" replace />}/>
                        <Route path='view-category' element={<ViewCategory/>}/>
                        <Route path='view-product' element={<ViewProduct/>}/>
                    </Routes>
                </main>
            </div>
        </div>
    </div>
    )
}

export default UserMasterLayout*/