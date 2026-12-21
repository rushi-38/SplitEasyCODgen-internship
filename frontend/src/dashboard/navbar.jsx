import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <nav className="navbar sticky-top bg-white shadow-sm">
            <div className="container-fluid">

                <Link className="navbar-brand fw-bold" to="/dashboard">
                    SplitEasy
                </Link>

                <button className="btn" onClick={logout}>
                    <i className="bi bi-box-arrow-right fs-4"></i>
                </button>

            </div>
        </nav>
    );
}

export default Navbar;