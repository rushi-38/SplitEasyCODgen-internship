import { Link } from "react-router-dom";
import { useState } from "react";

function Forgotpassword() {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setMessage("Please enter your registered email.");
            return;
        }

        console.log("Reset link requested for:", email);

        setMessage("If an account exists with this email, a password reset link will be sent.");
        setEmail("");
    };

    return (
        <form
            className="overflow-auto hide-scrollbar border shadow-lg rounded m-2 mt-5"
            onSubmit={handleSubmit}
            noValidate
        >
            <div className="form-container">

                <h4 className="text-center mb-3">
                    Forgot Password?
                </h4>

                <p className="text-muted text-center small">
                    Enter your registered email address.
                    We will send you a password reset link.
                </p>

                {/* Email */}
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Email Address
                    </label>

                    <input
                        type="email"
                        className="form-control form-control-sm"
                        id="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                {/* Message */}
                {message && (
                    <div className="alert alert-info mt-3" role="alert">
                        <small>{message}</small>
                    </div>
                )}

                {/* Button */}
                <button
                    type="submit"
                    className="btn btn-dark w-100 mt-2"
                >
                    Send Reset Link
                </button>

                <div className="text-center mt-3">
                    <Link
                        to="/login"
                        className="text-decoration-none"
                    >
                        Back to Login
                    </Link>
                </div>

            </div>
        </form>
    );
}

export default Forgotpassword;
