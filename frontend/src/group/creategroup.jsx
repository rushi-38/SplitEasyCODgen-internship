import { Link } from "react-router-dom";
import { useState } from "react";

function Creategroup() {
    const [groupname, setGroupname] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();     
        
        if (!groupname.trim()) {
            setError("Please enter a group name.");
            return;        }

        setError("");       
        
        console.log("Group Name:", groupname);
        console.log("Description:", description);  
        setGroupname("");
        setDescription("");
    };

    return (
        <form
            className=" overflow-auto hide-scrollbar needs-validation border shadow-lg rounded mt-5 m-2 p-1"
            onSubmit={onSubmit}
            noValidate
        >
            <div className="form-container">

              
                <div className="form form-control p-3">
                    <label
                        htmlFor="groupname"
                        className="col-form-label col-form-label-sm"
                    >
                        Group Name
                    </label>

                    <input
                        type="text"
                        className="form-control form-control-sm"
                        id="groupname"
                        placeholder="Eg. Hostelmates"
                        value={groupname}
                        onChange={(e) => setGroupname(e.target.value)}
                    />

                    {error && (
                        <div className="text-danger small mt-1">
                            {error}
                        </div>
                    )}
                </div>

                
                <div className="form form-control p-3">
                    <label
                        htmlFor="description"
                        className="col-form-label col-form-label-sm"
                    >
                        Description
                    </label>

                    <textarea
                        className="form-control"
                        id="description"
                        placeholder="Enter group description"
                        rows="2"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>

              
                <div className="d-flex justify-content-between">
                    <button
                        type="submit"
                        className="btn btn-dark mt-2"
                    >
                        Create
                    </button>

                    <Link
                        to="/groups"
                        className="btn btn-outline-secondary mt-2"
                    >
                        Cancel
                    </Link>
                </div>

            </div>
        </form>
    );
}

export default Creategroup;