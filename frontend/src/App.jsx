import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from"./dashboard/dashboard"
import Grouppage from "./group/grouppage";
import Navbar from "./dashboard/navbar";
import Footer from "./dashboard/footer";

function App() {
  return (
  <BrowserRouter>
  <Navbar/>
    <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/groups" element={<Grouppage/>} />
        
    </Routes>
    <Footer/>
</BrowserRouter>

  )
}

export default App;
