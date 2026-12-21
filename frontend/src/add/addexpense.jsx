import { useState } from "react";
import { Link } from "react-router-dom";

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

    // Sample groups
    const groups = [
        {
            id: 1,
            name: "Hostel Roommates",
            members: ["Rahul", "Amit", "Priya", "You"]
        },
        {
            id: 2,
            name: "Goa Trip",
            members: ["Rahul", "Amit", "Sneha", "You"]
        },
        {
            id: 3,
            name: "College Friends",
            members: ["Priya", "Amit", "Sneha", "You"]
        }
    ];

    // Find selected group
    const selectedGroup = groups.find(
        (group) => group.name === expense.group
    );

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setExpense({
            ...expense,
            [name]: value
        });

        if (name === "group") {
            setExpense({
                ...expense,
                group: value,
                paidBy: ""
            });
            setSelectedMembers([]);
        }
    };

    // Handle member selection
    const handleMemberChange = (member) => {
        setSelectedMembers((prev) =>
            prev.includes(member)
                ? prev.filter((item) => item !== member)
                : [...prev, member]
        );
    };

    // Calculate equal split
    const splitAmount = selectedMembers.length > 0 && expense.amount
        ? (Number(expense.amount) / selectedMembers.length).toFixed(2)
        : "0.00";

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!expense.title.trim() || !expense.amount || !expense.group || !expense.paidBy || selectedMembers.length === 0) {
            alert("Please fill all required fields and select members.");
            return;
        }

        console.log("Expense Details:", {
            ...expense,
            selectedMembers
        });

        alert("Expense added successfully!");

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
    };

    return (
        <form
            className=" border shadow-lg rounded m-2 mt-4"
            onSubmit={handleSubmit}
            noValidate
        >

            <div className=" overflow-auto hide-scrollbar form-container">

                <h4 className="text-center mb-4">
                    Add Expense
                </h4>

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
                            <option key={group.id} value={group.name}>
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
                            <option key={member} value={member}>
                                {member}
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
                        <option value="Unequal">Unequal Split</option>
                        <option value="Percentage">Percentage Split</option>
                    </select>
                </div>

                {/* Members */}
                {selectedGroup && (
                    <div className="mb-3">

                        <label className="form-label">
                            Split Among
                        </label>

                        {selectedGroup.members.map((member) => (
                            <div className="form-check" key={member}>

                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id={member}
                                    checked={selectedMembers.includes(member)}
                                    onChange={() => handleMemberChange(member)}
                                />

                                <label
                                    className="form-check-label"
                                    htmlFor={member}
                                >
                                    {member}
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
                    >
                        Add Expense
                    </button>

                </div>

            </div>
        </form>
    );
}

export default AddExpense;
