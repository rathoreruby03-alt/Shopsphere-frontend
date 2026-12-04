import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {

    const navigate = useNavigate();

    const {
        user,
        logout
    } = useAuth();

    const handleLogout = () => {

        logout();

        alert("Logged out successfully.");

        navigate("/");

    };

    if (!user) {

        return (

            <div className="container py-5 text-center">

                <h3>Please login to view your profile.</h3>

            </div>

        );

    }

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-header bg-warning text-dark">

                            <h3 className="mb-0">

                                My Profile

                            </h3>

                        </div>

                        <div className="card-body">

                            <div className="mb-3">

                                <label className="fw-bold">

                                    Full Name

                                </label>

                                <p>{user.name}</p>

                            </div>

                            <div className="mb-3">

                                <label className="fw-bold">

                                    Email

                                </label>

                                <p>{user.email}</p>

                            </div>

                            <div className="mb-3">

                                <label className="fw-bold">

                                    User ID

                                </label>

                                <p>{user.id}</p>

                            </div>

                            <button
                                className="btn btn-danger w-100"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Profile;