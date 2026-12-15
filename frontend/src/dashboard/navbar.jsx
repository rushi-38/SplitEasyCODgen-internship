import "../App.css";

function Navbar() {
    return (
        <>
            {/* Top Navbar */}
            <nav className="navbar sticky-top bg-white shadow-sm">
                <div className="container-fluid">
                    <a className="navbar-brand fw-bold" href="/">
                        SplitEasy
                    </a>

                    <button className="btn">
                        <i className="bi bi-person-circle fs-4"></i>
                    </button>
                </div>
            </nav>

            
        </>
    );
}

export default Navbar;