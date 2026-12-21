function Alltransaction(){
    const transactions = [
    {
        id: 1,
        title: "Dinner at Restaurant",
        group: "Hostel Roommates",
        paidBy: "Rahul",
        amount: 1200,
        date: "19 Dec 2026",
        splitType: "Equal",
        members: ["Rahul", "Amit", "Priya", "You"],
        status: "Completed"
    },
    {
        id: 2,
        title: "Goa Hotel Booking",
        group: "Goa Trip",
        paidBy: "Amit",
        amount: 6000,
        date: "18 Dec 2026",
        splitType: "Equal",
        members: ["Amit", "Rahul", "Sneha", "You"],
        status: "Completed"
    },
    {
        id: 3,
        title: "Electricity Bill",
        group: "Hostel Roommates",
        paidBy: "You",
        amount: 2400,
        date: "17 Dec 2026",
        splitType: "Equal",
        members: ["Rahul", "Amit", "Priya", "You"],
        status: "Completed"
    },
    {
        id: 4,
        title: "Movie Tickets",
        group: "College Friends",
        paidBy: "Priya",
        amount: 1000,
        date: "16 Dec 2026",
        splitType: "Equal",
        members: ["Priya", "Amit", "Sneha", "You"],
        status: "Completed"
    },
    {
        id: 5,
        title: "Grocery Shopping",
        group: "Hostel Roommates",
        paidBy: "Amit",
        amount: 850,
        date: "15 Dec 2026",
        splitType: "Unequal",
        members: ["Amit", "Rahul", "You"],
        status: "Completed"
    },
    {
        id: 6,
        title: "Petrol Expense",
        group: "Goa Trip",
        paidBy: "Sneha",
        amount: 1500,
        date: "14 Dec 2026",
        splitType: "Equal",
        members: ["Sneha", "Amit", "Rahul", "You"],
        status: "Completed"
    },
    {
        id: 7,
        title: "College Canteen",
        group: "College Friends",
        paidBy: "You",
        amount: 450,
        date: "13 Dec 2026",
        splitType: "Equal",
        members: ["Priya", "Amit", "Sneha", "You"],
        status: "Completed"
    },
    {
        id: 8,
        title: "Room Maintenance",
        group: "Hostel Roommates",
        paidBy: "Priya",
        amount: 1800,
        date: "12 Dec 2026",
        splitType: "Percentage",
        members: ["Rahul", "Amit", "Priya", "You"],
        status: "Completed"
    },
    {
        id: 9,
        title: "Beach Activities",
        group: "Goa Trip",
        paidBy: "Rahul",
        amount: 2200,
        date: "11 Dec 2026",
        splitType: "Unequal",
        members: ["Rahul", "Amit", "Sneha"],
        status: "Completed"
    },
    {
        id: 10,
        title: "Birthday Party",
        group: "College Friends",
        paidBy: "Sneha",
        amount: 3500,
        date: "10 Dec 2026",
        splitType: "Equal",
        members: ["Priya", "Amit", "Sneha", "You"],
        status: "Completed"
    }
];
    return(<div className="overflow-auto  hide-scrollbar" style={{
        height: "calc(100vh - 140px)",
        paddingBottom: "40px"
    }} >{transactions.map((transaction) => (
    <div key={transaction.id} className="group-card p-2 mb-2 overflow-auto  hide-scrollbar">
        <h6>{transaction.title}</h6>
        <p>{transaction.group}</p>
        <p className="text-danger">Paid by: {transaction.paidBy}</p>
        <h5>₹{transaction.amount.toLocaleString("en-IN")}</h5>
        <small>{transaction.date}</small>
    </div>
))}</div>)
}

export default Alltransaction;

