import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
    return (
        <nav className="navbar sticky-top bg-white shadow-sm">
            <div className="container-fluid">

                <Link className="navbar-brand fw-bold" to="/">
                    SplitEasy
                </Link>

                <button className="btn">
                    <i className="bi bi-person-circle fs-4"></i>
                </button>

            </div>
        </nav>
    );
}

export default Navbar;