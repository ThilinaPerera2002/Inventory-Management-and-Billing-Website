import react from "react";
import Logout from "../Logout";

function SidebarPublic (){

    const logoutSubmit =Logout();
    

    return(
            <nav className="sb-sidenav accordion sb-sidenav-dark shadow " id="sidenavAccordion">
                    <div className="sb-sidenav-menu ps-3">
                        <div className="nav mt-4">
                            <a className="nav-link" href="/home/user-dashboard">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-chart-simple"></i></div>
                                Dashboard
                            </a>

                            <a className="nav-link" href="/home/pos">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-money-check-dollar"></i></div>
                                Billing System
                            </a>

                            <div className="sb-sidenav-menu-heading">Inventary</div>
                            <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseCategory" aria-expanded="false" aria-controls="collapseCategory">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-book"></i></div>
                                Category
                                <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                            </a>
                            <div className="collapse" id="collapseCategory" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                                <nav className="sb-sidenav-menu-nested nav">
                                    <a className="nav-link" href="/home/view-category">View Category</a>
                                </nav>
                            </div>

                            <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseProduct" aria-expanded="false" aria-controls="collapseProduct">
                                <div className="sb-nav-link-icon"><i class="fa-solid fa-mobile-screen"></i></div>
                                Products
                                <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                            </a>
                            <div className="collapse" id="collapseProduct" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                                <nav className="sb-sidenav-menu-nested nav">
                                    <a className="nav-link" href="/home/view-product">View Product</a>
                                </nav>
                            </div>

                            
                        </div>
                    </div>
                    <div className="sb-sidenav-footer bg-dark">
                        <div className="d-grid m-1">
                            <button onClick={logoutSubmit} class="btn btn-danger btn-block shadow">Logout</button>
                        </div>
                    </div>
                </nav>

);
}

export default SidebarPublic;