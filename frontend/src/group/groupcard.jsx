import "../App.css";
function Groupcard() {
    const groups = [
        {
            id: 1,
            name: "Hostel Roommates",
            members: 4,
            amount: 3500,
            color: "hostel-group"
        },
        {
            id: 2,
            name: "Goa Trip",
            members: 6,
            amount: 12000,
            color: "goa-group"
        },

        {
            id: 3,
            name: "College Friends",
            members: 5,
            amount: 2500,
            color: "college-group"
        }
    ];
    return (
        <div>
            <div className="d-flex justify-content-between m-2">
                <div >
                    <h4>Groups</h4>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-outline-primary btn-sm">
                        <i className="bi bi-plus-circle me-1"></i>
                        Create
                    </button>

                    <button className="btn btn-primary btn-sm">
                        <i className="bi bi-people me-1"></i>
                        Join
                    </button>
                </div>
            </div>
            <div >
                {groups.map((group) => (
                    <div className={`grouplist-card border rounded   d-flex flex-column mb-1`} key={group.id}>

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



    )
}
export default Groupcard;