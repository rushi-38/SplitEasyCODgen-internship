import "../App.css";
import { Link } from "react-router-dom";
function Transaction() {

    const transactions = [
        {
            id: 1,
            title: "Dinner",
            group: "Hostel Roommates",
            paidBy: "You",
            amount: 850,
            date: "15 Dec 2026",
            status: "You Paid"
        },
        {
            id: 2,
            title: "Goa Hotel Booking",
            group: "Goa Trip",
            paidBy: "Rahul",
            amount: 4500,
            date: "14 Dec 2026",
            status: "You Owe"
        },
        {
            id: 3,
            title: "Electricity Bill",
            group: "Hostel Roommates",
            paidBy: "You",
            amount: 1200,
            date: "13 Dec 2026",
            status: "You Paid"
        },
        {
            id: 4,
            title: "Movie Tickets",
            group: "College Friends",
            paidBy: "Amit",
            amount: 900,
            date: "12 Dec 2026",
            status: "You Owe"
        },
        {
            id: 5,
            title: "Groceries",
            group: "Hostel Roommates",
            paidBy: "Priya",
            amount: 650,
            date: "11 Dec 2026",
            status: "You Are Owed"
        }
    ];

    return (
        <div className=" overflow-auto hide-scrollbar transaction-section">

            {/* Heading */}
            <div className="transaction-heading">
                <h5>Recent Transactions</h5>

                <Link className="text-decoration-none text-dark"to="/alltransactions">
                    View All <i className="bi bi-arrow-right"></i>
                </Link>
            </div>

            {/* Transactions */}
            <div className="transaction-container">

                {transactions.map((transaction) => (

                    <div className="transaction-card" key={transaction.id}>

                        {/* Left Content */}
                        <div className="transaction-info">

                            <h6>{transaction.title}</h6>

                            <small>
                                {transaction.group} · Paid by {transaction.paidBy}
                            </small>

                        </div>

                        {/* Right Content */}
                        <div className="transaction-details">

                            <h6>
                                ₹{transaction.amount.toLocaleString("en-IN")}
                            </h6>

                            <small>{transaction.date}</small>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Transaction;