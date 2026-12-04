import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);


    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

    };


    const handleSubmit = async (event) => {

        event.preventDefault();


        if (!formData.email || !formData.password) {

            alert("Please fill all fields.");

            return;
        }


        try {

            setLoading(true);


            // Use AuthContext login
            const result = await login(
                formData.email,
                formData.password
            );


            console.log(
                "Login result:",
                result
            );


            if (result.success) {

                alert("Login successful!");

                if (result.user?.role === "ADMIN") {

                    navigate("/admin");

                } else {

                    navigate("/");

                }

            } else {

                alert(result.message);

            }


        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            alert(
                "Unable to login."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-body p-4">

                            <h2 className="text-center mb-4">
                                Login
                            </h2>


                            <form onSubmit={handleSubmit}>


                                {/* Email */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                    />

                                </div>


                                {/* Password */}

                                <div className="mb-4">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                    />

                                </div>


                                {/* Login Button */}

                                <button
                                    type="submit"
                                    className="btn btn-warning w-100"
                                    disabled={loading}
                                >

                                    {loading
                                        ? "Logging in..."
                                        : "Login"}

                                </button>


                            </form>


                            <p className="text-center mt-3">

                                Don't have an account?{" "}

                                <Link to="/register">
                                    Register
                                </Link>

                            </p>


                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;