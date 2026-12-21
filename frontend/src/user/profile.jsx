import { Link } from "react-router-dom";

function Profile() {
    const user = {
        name: "Rahul Sharma",
        username: "rahul_sharma",
        email: "rahul.sharma@gmail.com",
        phone: "9876543210",
        upiid: "Rahul@axios",
        bio: "Computer Science student. Love travelling and exploring new places."
    };
    return (
        <form className="overflow-auto hide-scrollbar needs-validation border shadow-lg rounded  m-2" noValidate >
            <div className="form-container overflow-auto" style={{
        height: "calc(100vh - 140px)",
        paddingBottom: "40px"
    }}>


                <div className="mb-3 overflow-auto hide-scrollbar ">
                    <label htmlFor="name" className="form-label">
                        Name
                    </label>

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        id="name"
                        value={user.name}
                        placeholder="Eg. Rushikesh Yewale"
                        readOnly
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">
                        Username
                    </label>

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        id="username"
                        value={user.username}
                        placeholder="Eg.rusi38"
                        readOnly
                    />
                </div>

                <div className="row mb-3">

                    <div className="col-md-6 mb-3 mb-md-0">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            className="form-control form-control-sm"
                            id="email"
                            value={user.email}
                            placeholder="Enter your email"
                            readOnly
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="phone" className="form-label">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            className="form-control form-control-sm"
                            id="phone"
                            value={user.phone}
                            placeholder="Enter your phone number"
                            readOnly
                        />
                    </div>
                    <div className="col-md-6">
                        <label htmlFor="upiid" className="form-label">
                            Upi-id
                        </label>

                        <input
                            type="tel"
                            className="form-control form-control-sm"
                            id="upiid"
                            value={user.upiid}
                            placeholder="Enter your phone number"
                            readOnly
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="bio" className="form-label">Bio</label>
                    <textarea
                        type="text"
                        className="form-control form-control-sm text-area"
                        id="bio"
                        value={user.bio}
                        placeholder="your bio"
                        rows="2"
                        readOnly
                    />
                </div>
                <div className=" mt-2 buttons d-flex justify-content-between">
                    <Link className="btn btn btn-outline-primary " to="/resetpassword"> Reset password</Link>
                    <Link className="btn btn-outline-dark" to="/editform"> Edit</Link>
                </div>
            </div>
        </form>
    );
}

export default Profile;