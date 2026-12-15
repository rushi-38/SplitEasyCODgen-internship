import "../app.css";
import Footer from "./footer";
import Navbar from "./navbar";
import Cards from "./cards";
import Welcomesection from "./welcomesection";
import Groups from "./groups";
import Transcation from "./transactions";
function Dashboard(){
    return(<div className="dashboard-content">
    <Navbar/>
    <Welcomesection/>
    <Cards/>
    <Groups/>
    <Transcation/>
    <Footer/>
    </div>)
};
export default Dashboard;