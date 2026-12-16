import "../App.css";

import Cards from "./cards";
import Welcomesection from "./welcomesection";
import Groups from "./groups";
import Transcation from "./transactions";
function Dashboard(){
    return(<div className="dashboard-content">
    
    <Welcomesection/>
    <Cards/>
    <Groups/>
    <Transcation/>
  
    </div>)
};
export default Dashboard;