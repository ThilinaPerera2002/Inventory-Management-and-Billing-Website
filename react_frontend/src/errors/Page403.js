import react from "react";
import gif from "../assets/img/404error.gif";
import NavbarPublic from "../layouts/admin/frontend/NavbarPublic";
//import '../App.css'

function Page403() {
return (
        <section className="" style={{ height: "100%", width: "100%" }}>
        <div className="container">
            <div className="row">
            <div className="col-sm-12">
                <div className="container text-center">
                <div className="container" style={{ width: "80%" }}>
                    <h1 className="text-center text-danger">403</h1>
                    <img
                    src={gif}
                    alt="Access Denied GIF"
                    style={{ height: "400px", width: "85%" }}
                    />
                </div>
                <div className="container" style={{ paddingTop: "10px" }}>
                    <h3 className="h2 text-warning">Access Forbidden</h3>
                    <p className="text-muted">
                    You don’t have permission to access this page.
                    </p>
                    <a className="btn btn-outline-primary" href="/home">
                    Go to Home
                    </a>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>
);
}

export default Page403;
