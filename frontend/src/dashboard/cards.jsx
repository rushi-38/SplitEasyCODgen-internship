import "../App.css";

function Card() {
     const balanceSummary = {
    netBalance: 800,
    youOwe: 500,
    youAreOwed: 1300
};
    return (
         <div className="overflow-auto hide-scrollbar summary-cards  ">

           
            <div className="summary-card total-expense">
                <div className="summary-icon">
                    <i className="bi bi-wallet-fill"></i>
                </div>
                <h5>Net Balance</h5>
                <h2>{balanceSummary.netBalance}</h2>
            </div>

           
            <div className="summary-card you-owe">
                <div className="summary-icon">
                    <i className="bi bi-arrow-up-circle-fill"></i>
                </div>
                <h5>You Owe</h5>
                <h2>{balanceSummary.youOwe}</h2>
            </div>

           
            <div className="summary-card you-are-owed">
                <div className="summary-icon">
                    <i className="bi bi-arrow-down-circle-fill"></i>
                </div>
                <h5>You Are Owed</h5>
                <h2>{balanceSummary.youAreOwed}</h2>
            </div>

        </div>
    );
}

export default Card;