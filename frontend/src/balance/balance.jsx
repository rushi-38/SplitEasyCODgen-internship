import { useState } from "react";
import "../App.css";
function Balance() {

    const [youAreOweds, setYouAreOweds] = useState([
        {
            id: 1,
            name: "Amit",
            upiId: "amit@ybl",
            group: "Hostel Roommates",
            amount: 700,
            date: "19 Dec 2026",
            status: "Remaining"
        },
        {
            id: 2,
            name: "Priya",
            upiId: "priya@oksbi",
            group: "Goa Trip",
            amount: 450,
            date: "18 Dec 2026",
            status: "Paid"
        },
        {
            id: 3,
            name: "Rahul",
            upiId: "rahul@okaxis",
            group: "College Friends",
            amount: 350,
            date: "17 Dec 2026",
            status: "Remaining"
        },
        {
            id: 4,
            name: "Sneha",
            upiId: "sneha@okicici",
            group: "Goa Trip",
            amount: 500,
            date: "16 Dec 2026",
            status: "Remaining"
        }
    ]);

    const [youOwes, setYouOwes] = useState([
        {
            id: 1,
            name: "Rahul",
            upiId: "rahul@okaxis",
            group: "Hostel Roommates",
            amount: 500,
            date: "19 Dec 2026",
            status: "Remaining"
        },
        {
            id: 2,
            name: "Amit",
            upiId: "amit@ybl",
            group: "Goa Trip",
            amount: 300,
            date: "18 Dec 2026",
            status: "Paid"
        },
        {
            id: 3,
            name: "Priya",
            upiId: "priya@oksbi",
            group: "College Friends",
            amount: 450,
            date: "17 Dec 2026",
            status: "Remaining"
        },
        {
            id: 4,
            name: "Sneha",
            upiId: "sneha@okicici",
            group: "Goa Trip",
            amount: 250,
            date: "16 Dec 2026",
            status: "Paid"
        }
    ]);

    // Display only remaining payments
    const Remainingmembers = youOwes.filter(
        (youOwe) => youOwe.status === "Remaining"
    );

    const Remainingtopaids = youAreOweds.filter(
        (youAreOwed) => youAreOwed.status === "Remaining"
    );

    // Update payment status
    const handlePaid = (id) => {
        setYouOwes((prev) =>
            prev.map((member) =>
                member.id === id
                    ? { ...member, status: "Paid" }
                    : member
            )
        );
    };

    return (
       <div
    className="overflow-auto hide-scrollbar "
    style={{
        height: "calc(100vh - 140px)",
        paddingBottom: "40px"
    }}
>

            <h3>You Owe To:</h3>

            {Remainingmembers.map((Remainingmember) => (
                <div
                    className="group-card ps-3 mb-2 overflow-auto hide-scrollbar "
                    key={Remainingmember.id}
                    style={{ maxWidth: "500px", width: "100%" }}
                >
                    <h4>{Remainingmember.name}</h4>

                    <p>
                        <i className="bi bi-people"></i>{" "}
                        {Remainingmember.group} Member
                    </p>

                    <p>{Remainingmember.date}</p>

                    <div className="group-amount d-flex justify-content-between">

                        <div>
                            <span>Amount</span>
                            <h5>₹{Remainingmember.amount.toLocaleString("en-IN")}</h5>
                        </div>

                        <div className="mt-3">
                            <p>
                                UPI ID: {Remainingmember.upiId}

                                <button
                                    className="btn btn-sm"
                                    onClick={() =>{
                                        navigator.clipboard.writeText(Remainingmember.upiId);
                                         alert(`upiId:${Remainingmember.upiId} copied`);  
                                    }}
                                >
                                    <i className="bi bi-copy"></i>
                                </button>
                            </p>
                        </div>

                        <div>
                            <button
                                className="btn btn-success btn-sm mt-3"
                                onClick={() => handlePaid(Remainingmember.id)}
                            >
                                Paid
                            </button>
                        </div>

                    </div>
                </div>
            ))}

            <h4>You Are Owed:</h4>

            {Remainingtopaids.map((Remainingtopaid) => (
                <div
                    className="group-card ps-3 mb-2 "
                    key={Remainingtopaid.id}
                    style={{ maxWidth: "500px", width: "100%" }}
                >
                    <h4>{Remainingtopaid.name}</h4>

                    <p>
                        <i className="bi bi-people"></i>{" "}
                        {Remainingtopaid.group} Member
                    </p>

                    <p>{Remainingtopaid.date}</p>

                    <div className="group-amount d-flex justify-content-between">

                        <div>
                            <span>Amount</span>
                            <h5>₹{Remainingtopaid.amount.toLocaleString("en-IN")}</h5>
                        </div>

                        <div className="mt-3">
                            <p>
                                UPI ID: {Remainingtopaid.upiId}

                                <button
                                    className="btn btn-sm"
                                    onClick={() =>
                                        navigator.clipboard.writeText(Remainingtopaid.upiId)
                                    }
                                >
                                    <i className="bi bi-copy"></i>
                                </button>
                            </p>
                        </div>

                        <div>
                            <button className="btn btn-outline-primary btn-sm mt-3">
                                Notify
                            </button>
                        </div>

                    </div>
                </div>
            ))}

        </div>
    );
}

export default Balance;