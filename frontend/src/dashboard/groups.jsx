import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import "../App.css";

function Groups() {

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

    if (loading) {
        return <p>Loading groups...</p>;
    }

    if (error) {
        return <p className="text-danger">{error}</p>;
    }

    return (
        <div className="groups-section pt-3 overflow-auto hide-scrollbar">

            {/* Heading */}
            <div className="groups-heading d-flex justify-content-between align-items-center">
                <h5>My Groups</h5>

                <Link
                    className="text-decoration-none text-dark"
                    to="/groups"
                >
                    View all <i className="bi bi-arrow-right"></i>
                </Link>
            </div>

            {/* Group Cards */}
            <div className="groups-container">

                {groups.length === 0 ? (
                    <p>You haven't joined any groups yet.</p>
                ) : (

                    groups.slice(0, 3).map((group) => (

                        <Link
                            to={`/groups/${encodeURIComponent(group.name)}`}
                            className="text-decoration-none text-dark"
                            key={group._id}
                        >

                            <div className="group-card">

                                <h4>{group.name}</h4>

                                <p>
                                    <i className="bi bi-people"></i>
                                    {" "}{group.members.length} Members
                                </p>

                                <div className="group-amount">
                                    <span>Total Expenses</span>
                                    <h5>₹0</h5>
                                </div>

                            </div>

                        </Link>

                    ))

                )}

            </div>
        </div>
    );
}

export default Groups;