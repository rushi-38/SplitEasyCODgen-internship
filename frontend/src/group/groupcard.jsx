import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import "../App.css";

function Groupcard() {
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGroups = async () => {
            try {
                const response = await API.get("/auth/groups", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                });

                if (response.data.success) {
                    setGroups(response.data.groups);
                }

            } catch (error) {
                console.log("Fetch Groups Error:", error.response?.data);
                setError(
                    error.response?.data?.message || "Unable to fetch groups"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchGroups();
    }, []);

    const copyInviteCode = async (e, inviteCode) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            await navigator.clipboard.writeText(inviteCode);
            alert("Invite code copied!");
        } catch (error) {
            alert("Unable to copy invite code");
        }
    };

    if (loading) {
        return <p className="text-center mt-4">Loading groups...</p>;
    }

    if (error) {
        return <p className="text-danger text-center mt-4">{error}</p>;
    }

    return (
        <div
            className="overflow-auto hide-scrollbar"
            style={{
                height: "calc(100vh - 140px)",
                paddingBottom: "40px"
            }}
        >
            <div className="d-flex justify-content-between m-2">
                <h4>Groups</h4>

                <div className="d-flex gap-2">
                    <Link to="/creategroup" className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-plus-circle me-1"></i>
                        Create Group
                    </Link>

                    <Link to="/joingroup" className="btn btn-primary btn-sm">
                        <i className="bi bi-people me-1"></i>
                        Join
                    </Link>
                </div>
            </div>

            {groups.length === 0 ? (
                <p className="text-center mt-4">
                    You haven't created or joined any groups yet.
                </p>
            ) : (
                groups.map((group) => (
                    <Link
                        to={`/groups/${encodeURIComponent(group.name)}`} className="grouplist-card border rounded d-flex flex-column mb-1 text-decoration-none"
                        key={group._id}
                    >
                        <h5>{group.name}</h5>

                        <p>
                            <i className="bi bi-people"></i>
                            {group.members.length} Members
                        </p>

                        <small>
                            Invite Code: {group.inviteCode}

                            <button
                                type="button"
                                className="btn btn-sm"
                                onClick={(e) =>
                                    copyInviteCode(e, group.inviteCode)
                                }
                            >
                                <i className="bi bi-copy"></i>
                            </button>
                        </small>

                        <div className="group-amount">
                            <span>Total Expenses</span>
                            <h5>₹0</h5>
                        </div>
                    </Link>
                ))
            )}
        </div>
    );
}

export default Groupcard;