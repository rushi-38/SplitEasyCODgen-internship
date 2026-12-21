import { Link } from "react-router-dom";
import { useState } from "react";

function Editprofileform() {
    const [success, setSuccess] = useState(false);
    const [user, setUser] = useState({
        name: "Rahul Sharma",
        username: "rahul_sharma",
        email: "rahul.sharma@gmail.com",
        upiid:"Rahul@axios",
        phone: "9876543210",
        bio: "Computer Science student. Love travelling and exploring new places."
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Updated User:", user);
        setSuccess(true);
    };

    return (
        <form
            className=" overflow-auto hide-scrollbar needs-validation border shadow-lg rounded m-2 overflow-auto"
            onSubmit={handleSubmit}
            noValidate style={{
        height: "calc(100vh - 140px)",
        paddingBottom: "40px"
    }}
        >
            {success && (
            <div className="alert alert-success mt-3" role="alert">
                <small>Profile updated successfully!</small>
            </div>
        )}
            <div className="form-container">

                {/* Name */}
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                        Name
                    </label>

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        id="name"
                        value={user.name}
                        onChange={(e) =>
                            setUser({ ...user, name: e.target.value })
                        }
                        placeholder="Enter your name"
                    />
                </div>

                {/* Username */}
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">
                        Username
                    </label>

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        id="username"
                        value={user.username}
                        onChange={(e) =>
                            setUser({ ...user, username: e.target.value })
                        }
                        placeholder="Enter your username"
                    />
                </div>

                {/* Email and Phone */}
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
                            onChange={(e) =>
                                setUser({ ...user, phone: e.target.value })
                            }
                            placeholder="Enter your phone number"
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

                {/* Bio */}
                <div className="mb-3">
                    <label htmlFor="bio" className="form-label">
                        Bio
                    </label>

                    <textarea
                        className="form-control form-control-sm"
                        id="bio"
                        value={user.bio}
                        onChange={(e) =>
                            setUser({ ...user, bio: e.target.value })
                        }
                        placeholder="Write something about yourself"
                        rows="3"
                    />
                </div>

                {/* Buttons */}
                <div className="mt-3 d-flex justify-content-between">

                    <Link
                        to="/resetpassword"
                        className="btn btn-outline-primary"
                    >
                        Change Password
                    </Link>

                    <button type="submit" className="btn btn-dark">
                        Save Changes
                    </button>

                </div>

            </div>
        </form>
    );
}

export default Editprofileform;
