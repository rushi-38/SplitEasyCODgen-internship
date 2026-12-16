import { Link } from "react-router-dom";

function Footer() {
    return (
        <nav className="navbar fixed-bottom bg-white shadow-lg">
            <div className="container-fluid d-flex justify-content-around">

                <Link to="/" className="nav-link text-center">
                    <i className="bi bi-house fs-4"></i>
                    <small className="d-block">Home</small>
                </Link>

                <Link to="/groups" className="nav-link text-center">
                    <i className="bi bi-people fs-4"></i>
                    <small className="d-block">Groups</small>
                </Link>

                <Link to="/add-expense" className="nav-link text-center">
                    <i className="bi bi-plus-circle fs-3"></i>
                    <small className="d-block">Add</small>
                </Link>

                <Link to="/balances" className="nav-link text-center">
                    <i className="bi bi-wallet2 fs-4"></i>
                    <small className="d-block">Balances</small>
                </Link>

                <Link to="/profile" className="nav-link text-center">
                    <i className="bi bi-person fs-4"></i>
                    <small className="d-block">Profile</small>
                </Link>

            </div>
        </nav>
    );
}

export default Footer;