import react from "react";
import '../../assets/admin/css/styles.css';
import '../../assets/admin/js/scripts';
import POS from "../../components/frontend/POS";

import { Route, Routes, Navigate } from "react-router-dom";
import ViewCategory from "../../components/admin/category/ViewCategory";
import ViewProduct from "../../components/admin/product/ViewProduct";
import UserDashboard from "../../components/frontend/UserDashboard";
import NavbarPublic from "../../layouts/admin/frontend/NavbarPublic";
import SidebarPublic from "../../layouts/admin/frontend/SidebarPublic";

const Home = () => {

    return(
        <div className="sb-nav-fixed">
            <NavbarPublic/>
            <div id="layoutSidenav">

                <div id="layoutSidenav_nav">
                    <SidebarPublic/>
                </div>
                <div id="layoutSidenav_content">
                        <main>

                            <Routes>
                                {/*{routes.map((route,idx) => route.element ?(
                                            <Route key={idx} path={route.path} element={route.element} />
                                        ):null
                                    )*/}



                                <Route path="user-dashboard" element={<UserDashboard/>} />
                                <Route path="" element={<Navigate to="user-dashboard" replace />} />
                                <Route path="pos" element={<POS />}/>
                                <Route path="view-category" element={<ViewCategory/>}/>
                                <Route path="view-product" element={<ViewProduct/>} />
                            </Routes>

                        </main>
                        
                </div>

            </div>
        </div>

);
}

export default Home;