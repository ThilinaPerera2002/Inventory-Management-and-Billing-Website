import react from "react";
import Logout from "./Logout";

function Sidebar (){

    const logoutSubmit =Logout();

    return(
            //admin dashboard
            <nav className="sb-sidenav accordion sb-sidenav-dark" id="sidenavAccordion">
                    <div className="sb-sidenav-menu">
                        <div className="nav mt-3">
                            
                            <a className="nav-link" href="/admin/dashboard">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-chart-simple"></i></div>
                                Dashboard
                            </a>

                            <a className="nav-link" href="/admin/pos">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-money-check-dollar"></i></div>
                                Billing System
                            </a>

                            <div className="sb-sidenav-menu-heading">Inventary Management</div>
                            <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseCategory" aria-expanded="false" aria-controls="collapseCategory">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-book"></i></div>
                                Category
                                <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                            </a>
                            <div className="collapse" id="collapseCategory" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                                <nav className="sb-sidenav-menu-nested nav">
                                    <a className="nav-link" href="/admin/add-category">Add Category</a>
                                    <a className="nav-link" href="/admin/view-category">View Category</a>
                                </nav>
                            </div>

                            <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseProduct" aria-expanded="false" aria-controls="collapseProduct">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-mobile-screen"></i></div>
                                Products
                                <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                            </a>
                            <div className="collapse" id="collapseProduct" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                                <nav className="sb-sidenav-menu-nested nav">
                                    <a className="nav-link" href="/admin/add-product">Add Product</a>
                                    <a className="nav-link" href="/admin/view-product">View Product</a>
                                </nav>
                            </div>
            
                            <div className="sb-sidenav-menu-heading">Manage Users</div>
                            <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseLayouts" aria-expanded="false" aria-controls="collapseLayouts">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-user"></i></div>
                                Users
                                <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                            </a>
                            <div className="collapse" id="collapseLayouts" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                                <nav className="sb-sidenav-menu-nested nav">
                                    <a className="nav-link" href="/admin/view-users">View Users</a>
                                    <a className="nav-link" href="/admin/add-users">Add Users</a>
                                </nav>
                            </div>
                            <a className="nav-link" href="/admin/report">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-file-export"></i></div>
                                Report
                            </a>

                            
                        </div>
                    </div>
                    <div className="sb-sidenav-footer bg-dark">
                        <div className="d-grid m-1">
                            <button onClick={logoutSubmit} class="btn btn-danger btn-block">Logout <i class="fa-solid fa-right-to-bracket float-end pt-1"></i></button>
                        </div>
                    </div>
                </nav>

);
}

export default Sidebar;