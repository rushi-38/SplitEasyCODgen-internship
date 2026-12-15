import "../App.css";

function Card() {
    return (
        <div className="summary-cards">

            {/* Total Expense */}
            <div className="summary-card total-expense">
                <div className="summary-icon">
                    <i className="bi bi-wallet-fill"></i>
                </div>
                <h5>Total Expense</h5>
                <h2>₹2500</h2>
            </div>

            {/* You Owe */}
            <div className="summary-card you-owe">
                <div className="summary-icon">
                    <i className="bi bi-arrow-up-circle-fill"></i>
                </div>
                <h5>You Owe</h5>
                <h2>₹1500</h2>
            </div>

            {/* You Are Owed */}
            <div className="summary-card you-are-owed">
                <div className="summary-icon">
                    <i className="bi bi-arrow-down-circle-fill"></i>
                </div>
                <h5>You Are Owed</h5>
                <h2>₹1000</h2>
            </div>

        </div>
    );
}

export default Card;