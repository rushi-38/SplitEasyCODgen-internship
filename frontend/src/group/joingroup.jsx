import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function JoinGroup() {

    const navigate = useNavigate();

    const [inviteCode, setInviteCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!inviteCode.trim()) {
            setError("Please enter an invite code");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post(
                "/auth/joingroup",
                {
                    inviteCode: inviteCode.trim().toUpperCase()
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            setSuccess(response.data.message);

            setInviteCode("");

            // Redirect to the joined group's page
            setTimeout(() => {
                navigate(
                    `/groups/${encodeURIComponent(response.data.group.name)}`
                );
            }, 1000);

        } catch (error) {

            console.log("Join Group Error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to join group. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-6 col-lg-5">

                    <div className="card shadow-sm border-0">

                        <div className="card-body p-4">

                            <div className="text-center mb-4">

                                <i
                                    className="bi bi-people-fill text-primary"
                                    style={{ fontSize: "45px" }}
                                ></i>

                                <h3 className="mt-2">
                                    Join a Group
                                </h3>

                                <p className="text-muted">
                                    Enter the invite code shared by your friend.
                                </p>

                            </div>

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="alert alert-success">
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Invite Code
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control text-uppercase"
                                        placeholder="Enter invite code"
                                        value={inviteCode}
                                        onChange={(e) => {
                                            setInviteCode(
                                                e.target.value.toUpperCase()
                                            );
                                            setError("");
                                            setSuccess("");
                                        }}
                                        maxLength={20}
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >

                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Joining...
                                        </>
                                    ) : (
                                        "Join Group"
                                    )}

                                </button>

                            </form>

                            <div className="text-center mt-3">

                                <Link to="/groups">
                                    Back to Groups
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}