import react from "react";
import Navbar from './Navbar';
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import '../../assets/admin/css/styles.css';
import '../../assets/admin/js/scripts';
import routes from "../../routes/routes";
import Dashboard from "../../components/admin/Dashboard";
import Category from "../../components/admin/category/Category";
import POS from "../../components/frontend/POS";

import { Route, Routes, Navigate } from "react-router-dom";
import ViewCategory from "../../components/admin/category/ViewCategory";
import EditCategory from "../../components/admin/category/EditCategory";
import AddProduct from "../../components/admin/product/AddProduct";
import ViewProduct from "../../components/admin/product/ViewProduct";
import EditProduct from "../../components/admin/product/EditProduct";
import ViewUsers from "../../components/admin/users/ViewUsers";
import EditUsers from "../../components/admin/users/EditUsers";
import AddUsers from "../../components/admin/users/AddUsers";
import ReportGenerate from "../../components/admin/ReportGenerate";

const MasterLayout = () => {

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
                                <Route path="/" element={<Navigate to="dashboard" replace />} />
                                <Route path='dashboard' element={<Dashboard/>}/>

                                <Route path='add-category' element={<Category/>}/>
                                <Route path='view-category' element={<ViewCategory/>}/> 
                                <Route path='edit-category/:id' element={<EditCategory/>}/>

                                <Route path='add-product' element={<AddProduct/>}/>
                                <Route path='view-product' element={<ViewProduct/>}/>
                                <Route path='edit-product/:id' element={<EditProduct/>}/>

                                <Route path='view-users' element={<ViewUsers/>}/>
                                <Route path='edit-users/:id' element={<EditUsers/>}/>
                                <Route path='add-users' element={<AddUsers/>}/>
                                <Route path='report' element={<ReportGenerate/>}/>

                                <Route path='pos' element={<POS/>} />

                            </Routes>

                        </main>
                        <Footer/>
                </div>

            </div>
        </div>

);
}

export default MasterLayout;