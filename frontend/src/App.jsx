import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./dashboard/dashboard";
import Grouppage from "./group/grouppage";
import Navbar from "./dashboard/navbar";
import Footer from "./dashboard/footer";
import Creategroup from "./group/creategroup";
import Joingroup from "./group/joingroup";
import Profile from "./user/profile";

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
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;