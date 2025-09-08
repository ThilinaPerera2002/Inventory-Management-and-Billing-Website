import axios from "axios";
import { useEffect, useState } from "react";

const Navbar =()=>{

    {/*const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        // Update time every second
        const timer = setInterval(() => {
        setCurrentTime(new Date());
        }, 1000);

        // Clear interval on component unmount
        return () => clearInterval(timer);
    }, []);*/}

    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get('/api/user', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('auth_token')}` // Only if you're using token auth
            }
        }).then(res => {
            if (res.status === 200) {
                setUser(res.data);
            }
        }).catch(err => {
            console.error("User fetch error", err);
        });
    }, []);

    return(
        <nav className="sb-topnav navbar navbar-expand navbar-dark bg-dark">
            
            <a className="text-decoration-none text-light h3 ps-4 pt-2" href="/home">Mobile Lanka</a>
            
            <button className="btn btn-link btn-sm order-1 order-lg-0 ms-4 me-lg-0 text-white" onClick={() => document.body.classList.toggle("sb-sidenav-toggled")}>
                <i className="fas fa-bars"></i>
            </button>
            
            {/*<div className="navbar-brand">
                {currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}
            </div>*/}
            <div className="ms-auto d-flex align-items-center gap-2 pe-4">
                {user && (
                    <>
                        <img
                            src={`http://localhost:8000/${user.image}`}
                            alt="User"
                            className="rounded-circle"
                            width="40"
                            height="40"
                            style={{ objectFit: "cover" }}
                        />
                        <span className="text-light pt-3">
                            <p className="text-danger" style={{ fontSize: "0.8rem",fontWeight:"bold" }}>{user.name}</p>
                        </span>
                    </>
                )}
            </div>
        </nav>

);
}

export default Navbar;