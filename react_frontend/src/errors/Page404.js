import react from "react";
import gif from "../assets/img/404error.gif";

function Page404() {
    return (
    <section className="" style={{height:"100%",width:"100%"}}>
        <div className="container">
            <div className="row">
                <div className="col-sm-12">
                    <div className="container text-center" style={{}}>
                        <div className="container" style={{width:"80%"}}>
                            <h1 className="text-center text-danger">404</h1>
                            <img
                                src={gif}
                                alt="404 error GIF"
                                style={{height:"400px",width:"85%"}}
                                />
                        </div>
                        <div className="container" style={{paddingTop:"10px"}}>
                            <h3 className="h2 text-warning">Looks Like You Are Lost</h3>
                            <p className="text-muted">The page you are looking for not available</p>
                            <a className="btn btn-outline-primary" href="/home">Go to Home</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
}

export default Page404;
