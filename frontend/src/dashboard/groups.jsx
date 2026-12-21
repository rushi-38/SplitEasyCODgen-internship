import { Link } from "react-router-dom";
import "../App.css";

function Groups() {
    const groups = [
        {
            id: 1,
            name: "Hostel Roommates",
            members: 4,
            amount: 3500,
            icon: "bi-house-fill",
            color: "hostel-group"
        },
        {
            id: 2,
            name: "Goa Trip",
            members: 6,
            amount: 12000,
            icon: "bi-airplane-fill",
            color: "goa-group"
        },
        
        {
            id: 3,
            name: "College Friends",
            members: 5,
            amount: 2500,
            icon: "bi-people-fill",
            color: "college-group"
        }
    ];

    return (
        <div className="groups-section pt-3 overflow-auto hide-scrollbar ">

            {/* Heading */}
            <div className="groups-heading d-flex justify-content-between align-items-center">
                <h5>My Groups</h5>
                <Link className="text-decoration-none text-dark"to="/groups">View all<i className="bi bi-arrow-right"></i></Link>
            </div>

            {/* Group Cards */}
          <div className="groups-container">

    {groups.map((group) => (
        <div className={`group-card ${group.color}`} key={group.id}>

            <h4>{group.name}</h4>

            <p>
                <i className="bi bi-people"></i>
                {group.members} Members
            </p>

            <div className="group-amount">
                <span>Total Expenses</span>
                <h5>₹{group.amount.toLocaleString("en-IN")}</h5>
            </div>

        </div>
    ))}

</div>
        </div>
    );
}

export default Groups;