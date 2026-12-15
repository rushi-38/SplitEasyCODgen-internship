function Footer (){
    return(<>{/* Bottom Navbar */}
            <nav className="navbar fixed-bottom bg-white shadow-lg">
                <div className="container-fluid d-flex justify-content-around">

                    <a href="/" className="nav-link text-center">
                        <i className="bi bi-house fs-4"></i>
                        <small className="d-block">Home</small>
                    </a>

                    <a href="/groups" className="nav-link text-center">
                        <i className="bi bi-people fs-4"></i>
                        <small className="d-block">Groups</small>
                    </a>

                    <a href="/add-expense" className="nav-link text-center">
                        <i className="bi bi-plus-circle fs-3"></i>
                        <small className="d-block">Add</small>
                    </a>

                    <a href="/balances" className="nav-link text-center">
                        <i className="bi bi-wallet2 fs-4"></i>
                        <small className="d-block">Balances</small>
                    </a>

                    <a href="/profile" className="nav-link text-center">
                        <i className="bi bi-person fs-4"></i>
                        <small className="d-block">Profile</small>
                    </a>

                </div>
            </nav></>)
}
export default Footer;