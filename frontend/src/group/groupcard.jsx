import { Link } from "react-router-dom";
import "../App.css";
function Groupcard() {
    const groups = [
        {
            id: 1,
            name: "Hostel Roommates",
            members: 4,
            amount: 3500,

        },
        {
            id: 2,
            name: "Goa Trip",
            members: 6,
            amount: 12000,

        },

        {
            id: 3,
            name: "College Friends",
            members: 5,
            amount: 2500,

        }
    ];
    return ( 
        <div className="overflow-auto hide-scrollbar " style={{
        height: "calc(100vh - 140px)",
        paddingBottom: "40px"
    }}>
            <div className="d-flex justify-content-between m-2" >
                <div >
                    <h4>Groups</h4>
                </div>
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
            <div >
                {groups.map((group) => (
                    <Link
                        to={`/groups/${group.name}`}
                        className="grouplist-card border rounded d-flex flex-column mb-1 text-decoration-none"
                        key={group.id}
                    >

                        <h4>{group.name}</h4>

                        <p>
                            <i className="bi bi-people"></i>
                            {group.members} Members
                        </p>

                        <div className="group-amount">
                            <span>Total Expenses</span>
                            <h5>₹{group.amount.toLocaleString("en-IN")}</h5>
                        </div>

                    </Link>
                ))}
            </div>
        </div>



    )
}
export default Groupcard;