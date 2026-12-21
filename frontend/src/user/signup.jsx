
import { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";
import API from "../api/axios";

function Signup() {

    const [user, setUser] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        if (!user.name.trim() || !user.username.trim() ||
            !user.email.trim() || !user.phone.trim() || !user.password) {

            alert("Please fill all required fields.");
            return;
        }

        if (user.password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        if (user.password !== user.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/signup", {
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone,
                password: user.password
            });

            console.log("Signup Response:", response.data);

            if (response.data.success) {

                localStorage.setItem("token", response.data.token);
  localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
    );
                alert("Account created successfully!");

                setUser({
                    name: "",
                    username: "",
                    email: "",
                    phone: "",
                    password: "",
                    confirmPassword: ""
                });
                Navigate("/");
            }

        } catch (error) {

            console.log("Signup Error:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Signup failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            className="mt-5 overflow-auto hide-scrollbar needs-validation border shadow-lg rounded m-2 p-3"
            noValidate
            onSubmit={onSubmit}
            style={{
                height: "calc(100vh - 140px)",
                paddingBottom: "40px"
            }}
        >
            <div className="form-container overflow-auto">

                <h4 className="text-center mb-4">Create Account</h4>

                <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                        Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        className="form-control form-control-sm"
                        id="name"
                        value={user.name}
                        onChange={handleChange}
                        placeholder="Eg. Rushikesh Yewale"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="username" className="form-label">
                        Username
                    </label>

                    <input
                        type="text"
                        name="username"
                        className="form-control form-control-sm"
                        id="username"
                        value={user.username}
                        onChange={handleChange}
                        placeholder="Eg. rushi38"
                    />
                </div>

                <div className="row mb-3">

                    <div className="col-md-6 mb-3 mb-md-0">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            className="form-control form-control-sm"
                            id="email"
                            value={user.email}
                            onChange={handleChange}
                            placeholder="Eg. rushi@gmail.com"
                        />
                    </div>

                    <div className="col-md-6">
                        <label htmlFor="phone" className="form-label">
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            className="form-control form-control-sm"
                            id="phone"
                            value={user.phone}
                            onChange={handleChange}
                            placeholder="Eg. 9594XXXXX"
                        />
                    </div>

                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        className="form-control form-control-sm"
                        id="password"
                        value={user.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        name="confirmPassword"
                        className="form-control form-control-sm"
                        id="confirmPassword"
                        value={user.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm password"
                    />
                </div>

                <div className="d-flex justify-content-around align-items-center mt-4">

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                    <Link className="btn btn-outline-primary" to="/login">
                        Sign-in
                    </Link>

                </div>

            </div>
        </form>
    );
}

export default Signup;
