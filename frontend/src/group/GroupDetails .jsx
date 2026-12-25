import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function GroupDetails() {
    const { groupName } = useParams();

    const [selectedGroup, setSelectedGroup] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGroup = async () => {
            try {
                const response = await API.get(
                    `/auth/groups/${encodeURIComponent(groupName)}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );

                if (response.data.success) {
                    setSelectedGroup(response.data.group);
                }
            } catch (error) {
                console.log("Fetch Group Error:", error.response?.data);

                setError(
                    error.response?.data?.message || "Unable to fetch group"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchGroup();
    }, [groupName]);

    if (loading) {
        return <p>Loading group details...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!selectedGroup) {
        return <p>Group not found.</p>;
    }

    return (
        <div className="container-fluid mt-3 overflow-auto hide-scrollbar">

            <h4>{selectedGroup.name}</h4>
            <p>{selectedGroup.description}</p>

            <h5 className="mt-4">
                Members ({selectedGroup.members.length})
            </h5>

            <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle text-center">

                    <thead className="table-light">
                        <tr>
                            <th>Name</th>

                            <th>Paid</th>
                            <th>Share</th>
                            <th>Status</th>

                        </tr>
                    </thead>

                    <tbody>
                        {selectedGroup.members.map((member) => (
                            <tr key={member.user._id}>

                                <td className="text-start">
                                    {member.user.name}
                                    ({member.role})
                                </td>



                                <td>₹0</td>

                                <td>₹0</td>

                                <td>
                                    <span className="badge bg-warning text-dark">
                                        Pending
                                    </span>
                                </td>
                                <td>
                                    {member.role == "admin" && (
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                console.log("Delete member:", member.user._id)
                                            }
                                        >
                                            <i className="bi bi-trash"></i>
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    );
}

export default GroupDetails;