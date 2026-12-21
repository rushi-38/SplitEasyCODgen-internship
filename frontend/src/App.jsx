import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./dashboard/dashboard";
import Grouppage from "./group/grouppage";
import Navbar from "./dashboard/navbar";
import Footer from "./dashboard/footer";
import Creategroup from "./group/creategroup";
import Joingroup from "./group/joingroup";
import Profile from "./user/profile";
import Editprofileform from "./user/editprofileform";
import Resetpassword from "./user/resetpassword";
import Forgotpassword from "./user/forgotpassword";
import GroupDetails from "./group/GroupDetails ";
import Addpage from "./add/addpage";
import Balancepage from "./balance/balancepage";
import Alltransaction from "./add/alltransaction";
import Signup from "./user/signup";
import Login from"./user/login";
function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/groups" element={<Grouppage />} />
                <Route path="/creategroup" element={<Creategroup />} />
                <Route path="/joingroup" element={<Joingroup />} />
                <Route path="/profile" element={<Profile/>}/>
                <Route path="/editform" element={<Editprofileform/>}/>
                <Route path="/resetpassword" element={<Resetpassword/>}/>
                <Route path="/forgotpassword" element={<Forgotpassword/>}/>
               <Route path="/groups/:groupName" element={<GroupDetails/>} />
                <Route path="/add-expense" element={<Addpage/>}/>
                <Route path="/balances" element={<Balancepage/>}/>
                <Route path="/alltransactions" element={<Alltransaction/>}/>
                <Route path="/signup" element={<Signup/>}/>
                <Route path="/login" element={<Login/>}/>
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;