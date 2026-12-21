import "../App.css";

function Welcomesection() {

    const user = JSON.parse(localStorage.getItem("user") || "null");

    return (
        <>
            <div className="welcomesection">
                <h2>Welcome, {user?.username || "User"}!</h2>
            </div>
        </>
    );
}

export default Welcomesection;