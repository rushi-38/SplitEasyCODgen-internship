import { useParams } from "react-router-dom";

function GroupDetails() {
  const groups = [
    {
        id: 1,
        name: "Hostel Roommates",
        members: [
            { id: 1, name: "Rahul", paid: 900, share: 400, balance: 500 },
            { id: 2, name: "Amit", paid: 300, share: 400, balance: -100 },
            { id: 3, name: "Priya", paid: 0, share: 400, balance: -400 },
            { id: 4, name: "You", paid: 0, share: 0, balance: 0 }
        ]
    },
    {
        id: 2,
        name: "Goa Trip",
        members: [
            { id: 1, name: "Rahul", paid: 5000, share: 3000, balance: 2000 },
            { id: 2, name: "Amit", paid: 1000, share: 3000, balance: -2000 },
            { id: 3, name: "Sneha", paid: 3000, share: 3000, balance: 0 },
            { id: 4, name: "You", paid: 3000, share: 3000, balance: 0 }
        ]
    },
    {
        id: 3,
        name: "College Friends",
        members: [
            { id: 1, name: "Priya", paid: 1000, share: 500, balance: 500 },
            { id: 2, name: "Amit", paid: 200, share: 500, balance: -300 },
            { id: 3, name: "Sneha", paid: 300, share: 500, balance: -200 },
            { id: 4, name: "You", paid: 500, share: 500, balance: 0 }
        ]
    }
];
    const { groupName } = useParams();

    const selectedGroup = groups.find(
    (group) => group.name === groupName
);
    return (
        <div className="overflow-auto hide-scrollbar ">
{selectedGroup.members.map((member) => (
    <div key={member.id} className="card p-3 mb-2">
        <h6>{member.name}</h6>

        <p>Paid: ₹{member.paid}</p>
        <p>Share: ₹{member.share}</p>

        <span>
            {member.balance > 0
                ? `Owed ₹${member.balance}`
                : member.balance < 0
                ? `Owes ₹${Math.abs(member.balance)}`
                : "Settled"}
        </span>

        <button className="btn btn-danger btn-sm">
            Delete
        </button>
    </div>
))}

            
        </div>
    );
}

export default GroupDetails;