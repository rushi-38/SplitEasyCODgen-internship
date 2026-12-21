
import { useState } from "react";
import { Link,useNavigate  } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
const navigate = useNavigate();
    const [user, setUser] = useState({
        email: "",
        password: ""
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

        if (!user.email.trim() || !user.password) {
            alert("Please fill all required fields.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/login", {
                email: user.email,
                password: user.password
            });

            console.log("Login Response:", response.data);

            if (response.data.success) {

                localStorage.setItem("token", response.data.token);
  localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
    );
                alert("Login successful!");

                setUser({
                    email: "",
                    password: ""
                });

                  navigate("/");
            }

        } catch (error) {

            console.log("Login Error:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Login failed. Please try again."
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

                <h4 className="text-center mb-4">Login Account</h4>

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

                <div className="d-flex justify-content-around align-items-center mt-4">

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                    <Link className="btn btn-outline-primary" to="/signup">
                        Create Account
                    </Link>

                </div>

            </div>

        </form>
    );
}
