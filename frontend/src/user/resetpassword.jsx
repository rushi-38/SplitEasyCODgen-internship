import { Link } from "react-router-dom";
import { useState } from "react";

function Resetpassword() {

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    return (
        <form className="needs-validation border shadow-lg rounded m-2 mt-5" noValidate>

            <div className="form-container">

                {/* Current Password */}
                <div className="mb-3 overflow-auto hide-scrollbar ">
                    <label htmlFor="currentpassword" className="form-label">
                        Current Password
                    </label>

                    <div className="position-relative">
                        <input
                            type={showCurrent ? "text" : "password"}
                            className="form-control form-control-sm"
                            id="currentpassword"
                            placeholder="Enter your current password"
                        />

                        <i
                            className={`bi ${showCurrent ? "bi-eye":"bi-eye-slash"} position-absolute top-50 end-0 translate-middle-y me-3`}
                            role="button"
                            onClick={() => setShowCurrent(!showCurrent)}
                        ></i>
                    </div>
                </div>

                {/* New Password */}
                <div className="mb-3">
                    <label htmlFor="newpassword" className="form-label">
                        New Password
                    </label>

                    <div className="position-relative">
                        <input
                            type={showNew ? "text" : "password"}
                            className="form-control form-control-sm"
                            id="newpassword"
                            placeholder="Enter your new password"
                        />

                        <i
                            className={`bi ${showNew ?  "bi-eye":"bi-eye-slash" } position-absolute top-50 end-0 translate-middle-y me-3`}
                            role="button"
                            onClick={() => setShowNew(!showNew)}
                        ></i>
                    </div>
                </div>

                {/* Confirm New Password */}
                <div className="mb-3">
                    <label htmlFor="confirmpassword" className="form-label">
                        Confirm New Password
                    </label>

                    <div className="position-relative">
                        <input
                            type={showConfirm ? "text" : "password"}
                            className="form-control form-control-sm"
                            id="confirmpassword"
                            placeholder="Confirm your new password"
                        />

                        <i
                            className={`bi ${showConfirm ? "bi-eye":"bi-eye-slash" } position-absolute top-50 end-0 translate-middle-y me-3`}
                            role="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                        ></i>
                    </div>
                </div>

            </div>

            {/* Buttons */}
            <div className="d-flex justify-content-between m-3 p-2">

                <button type="submit" className="btn btn-outline-success btn-md">
                    Reset Password
                </button>

                <Link
                    to="/forgotpassword"
                    className="link-underline-primary link-opacity-75 text-primary mt-3"
                >
                    Forgot Password?
                </Link>

            </div>

        </form>
    );
}

export default Resetpassword;
