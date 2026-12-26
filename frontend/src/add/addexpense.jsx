import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function AddExpense() {

    const [expense, setExpense] = useState({
        title: "",
        amount: "",
        group: "",
        paidBy: "",
        date: new Date().toISOString().split("T")[0],
        splitType: "Equal",
        description: ""
    });

    const [selectedMembers, setSelectedMembers] = useState([]);
    const [groups, setGroups] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch user's groups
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

    // Find selected group
    const selectedGroup = groups.find(
        (group) => group._id === expense.group
    );

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setExpense((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "group" ? { paidBy: "" } : {})
        }));

        if (name === "group") {
            setSelectedMembers([]);
        }

        setError("");
        setSuccess("");
    };

    // Handle member selection
    const handleMemberChange = (memberId) => {
        setSelectedMembers((prev) =>
            prev.includes(memberId)
                ? prev.filter((item) => item !== memberId)
                : [...prev, memberId]
        );

        setError("");
    };

    // Calculate equal split preview
    const splitAmount =
        selectedMembers.length > 0 && expense.amount
            ? (Number(expense.amount) / selectedMembers.length).toFixed(2)
            : "0.00";

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const totalAmount = Number(expense.amount);

        if (
            !expense.title.trim() ||
            !Number.isFinite(totalAmount) ||
            totalAmount <= 0 ||
            !expense.group ||
            !expense.paidBy ||
            selectedMembers.length === 0 ||
            !expense.date
        ) {
            setError("Please fill all required fields and select members.");
            return;
        }

        if (expense.splitType !== "Equal") {
            setError("Only equal splitting is currently supported.");
            return;
        }

        try {
            setSubmitting(true);

            // Prepare data for backend
            const expenseData = {
                group: expense.group,
                title: expense.title.trim(),
                amount: totalAmount,
                paidBy: expense.paidBy,

                // Backend expects an array of user IDs
                splitAmong: selectedMembers,

                // Frontend date maps to backend expenseDate
                expenseDate: expense.date,

                splitType: expense.splitType,
                description: expense.description.trim()
            };

            // Send expense to backend
            const response = await API.post(
                "/auth/expenses",
                expenseData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            if (response.data.success) {

                setSuccess("Expense added successfully!");

                // Reset form
                setExpense({
                    title: "",
                    amount: "",
                    group: "",
                    paidBy: "",
                    date: new Date().toISOString().split("T")[0],
                    splitType: "Equal",
                    description: ""
                });

                setSelectedMembers([]);
            }

        } catch (error) {

            console.log("Add Expense Error:", error.response?.data);

            setError(
                error.response?.data?.message ||
                "Unable to add expense. Please try again."
            );

        } finally {
            setSubmitting(false);
        }
    };

    // Loading state
    if (loading) {
        return <p>Loading groups...</p>;
    }

    // Fetch error
    if (error && groups.length === 0) {
        return <p className="text-danger">{error}</p>;
    }

    return (
        <form
            className="border shadow-lg rounded m-2 mt-4"
            onSubmit={handleSubmit}
            style={{ paddingBottom: "140px" }}
            noValidate
        >

            <div className="overflow-auto hide-scrollbar form-container">

                <h4 className="text-center mb-4">
                    Add Expense
                </h4>

                {/* Success Message */}
                {success && (
                    <div className="alert alert-success">
                        {success}
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {/* Expense Title */}
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">
                        Expense Title
                    </label>

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        id="title"
                        name="title"
                        value={expense.title}
                        onChange={handleChange}
                        placeholder="Eg. Dinner"
                    />
                </div>

                {/* Amount */}
                <div className="mb-3">
                    <label htmlFor="amount" className="form-label">
                        Amount (₹)
                    </label>

                    <input
                        type="number"
                        className="form-control form-control-sm"
                        id="amount"
                        name="amount"
                        value={expense.amount}
                        onChange={handleChange}
                        placeholder="Enter amount"
                        min="0.01"
                        step="0.01"
                    />
                </div>

                {/* Group */}
                <div className="mb-3">
                    <label htmlFor="group" className="form-label">
                        Select Group
                    </label>

                    <select
                        className="form-select form-select-sm"
                        id="group"
                        name="group"
                        value={expense.group}
                        onChange={handleChange}
                    >
                        <option value="">Choose Group</option>

                        {groups.map((group) => (
                            <option key={group._id} value={group._id}>
                                {group.name}
                            </option>
                        ))}

                    </select>
                </div>

                {/* Paid By */}
                <div className="mb-3">
                    <label htmlFor="paidBy" className="form-label">
                        Paid By
                    </label>

                    <select
                        className="form-select form-select-sm"
                        id="paidBy"
                        name="paidBy"
                        value={expense.paidBy}
                        onChange={handleChange}
                        disabled={!selectedGroup}
                    >
                        <option value="">Select Member</option>

                        {selectedGroup?.members.map((member) => (
                            <option
                                key={member.user._id}
                                value={member.user._id}
                            >
                                {member.user.name}
                            </option>
                        ))}

                    </select>
                </div>

                {/* Date */}
                <div className="mb-3">
                    <label htmlFor="date" className="form-label">
                        Expense Date
                    </label>

                    <input
                        type="date"
                        className="form-control form-control-sm"
                        id="date"
                        name="date"
                        value={expense.date}
                        onChange={handleChange}
                    />
                </div>

                {/* Split Type */}
                <div className="mb-3">
                    <label htmlFor="splitType" className="form-label">
                        Split Type
                    </label>

                    <select
                        className="form-select form-select-sm"
                        id="splitType"
                        name="splitType"
                        value={expense.splitType}
                        onChange={handleChange}
                    >
                        <option value="Equal">Equal Split</option>

                        <option value="Unequal" disabled>
                            Unequal Split (Coming Soon)
                        </option>

                        <option value="Percentage" disabled>
                            Percentage Split (Coming Soon)
                        </option>

                    </select>
                </div>

                {/* Members */}
                {selectedGroup && (
                    <div className="mb-3">

                        <label className="form-label">
                            Split Among
                        </label>

                        {selectedGroup.members.map((member) => (
                            <div
                                className="form-check"
                                key={member.user._id}
                            >
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id={member.user._id}
                                    checked={selectedMembers.includes(member.user._id)}
                                    onChange={() =>
                                        handleMemberChange(member.user._id)
                                    }
                                />

                                <label
                                    className="form-check-label"
                                    htmlFor={member.user._id}
                                >
                                    {member.user.name}
                                </label>

                            </div>
                        ))}

                        <div className="alert alert-info mt-3">
                            <small>
                                Each member pays: ₹{splitAmount}
                            </small>
                        </div>

                    </div>
                )}

                {/* Description */}
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">
                        Description (Optional)
                    </label>

                    <textarea
                        className="form-control form-control-sm"
                        id="description"
                        name="description"
                        rows="3"
                        value={expense.description}
                        onChange={handleChange}
                        placeholder="Add expense details..."
                    />

                </div>

                {/* Buttons */}
                <div className="d-flex justify-content-between mt-3">

                    <Link
                        to="/"
                        className="btn btn-outline-secondary"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        className="btn btn-dark"
                        disabled={submitting}
                    >
                        {submitting ? "Saving..." : "Add Expense"}
                    </button>

                </div>

            </div>

        </form>
    );
}

export default AddExpense;