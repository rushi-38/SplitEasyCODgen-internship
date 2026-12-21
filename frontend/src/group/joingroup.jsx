import { Link } from "react-router-dom";
import "../App.css";
import { useState } from "react";

function Joingroup() {

    const[code,setCode]=useState("");
    const [error, setError] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();     
        
        if (!code.trim()) {
            setError("Please enter the Group Code.");
            return;        }

        setError("");       
        
        console.log("Group Code:",code);
       setCode("")
    };
    return (<form onSubmit={onSubmit} className=" overflow-auto hide-scrollbar needs-validation border shadow-lg rounded mt-5 m-2  " noValidate>
        <div className="form-container">

            <div className="form form-control p-2">
                <label
                    htmlFor="groupcode"
                    className="col-form-label col-form-label "
                >
                    Group Code
                </label>

                <input
                    type="text"
                    className="form-control form-control-sm"
                    id="groupcode"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Eg. SX-vmlif"
                 

                />


                {error && (
                        <div className="text-danger small mt-1">
                            {error}
                        </div>
                    )} 
                <div className="d-flex justify-content-between">
                    
                    <button type="submit" className="btn btn-sm btn-dark m-3">
    Join
</button>
                    <Link className="btn btn-sm btn-outline-dark m-3" to="/creategroup">CreateGroup</Link>
                </div>
            </div>



        </div>
    </form>)
}

export default Joingroup;