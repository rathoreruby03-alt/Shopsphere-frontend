import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

function AdminCustomers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadCustomers = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/users/admin/customers"
            );

            console.log("Admin customers:", response.data);

            setCustomers(response.data || []);
        } catch (error) {
            console.error(
                "Error loading customers:",
                error
            );

            alert(
                error.response?.data ||
                "Unable to load customers."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCustomers();
    }, []);

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div
                    className="spinner-border text-warning"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading customers...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Header */}
            <div className="mb-4">
                <h1 className="fw-bold">
                    Customer Management
                </h1>

                <p className="text-muted">
                    View registered ShopSphere customers.
                </p>
            </div>

            {/* Customer count */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-1">
                        Total Customers
                    </h5>

                    <h2 className="fw-bold mb-0">
                        {customers.length}
                    </h2>
                </div>
            </div>

            {/* Customer table */}
            {customers.length === 0 ? (

                <div className="text-center py-5">
                    <h4>
                        No customers found
                    </h4>

                    <p className="text-muted">
                        There are no registered customers yet.
                    </p>
                </div>

            ) : (

                <div className="table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>

                        </thead>

                        <tbody>

                            {customers.map((customer) => (

                                <tr key={customer.id}>

                                    <td>
                                        {customer.id}
                                    </td>

                                    <td>
                                        <Link
                                            to={`/admin/customers/${customer.id}`}
                                            className="text-decoration-none fw-bold"
                                        >
                                            {customer.name}
                                        </Link>
                                    </td>

                                    <td>
                                        {customer.email}
                                    </td>

                                    <td>
                                        <span className="badge bg-success">
                                            {customer.role}
                                        </span>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

            {/* Back button */}
            <div className="mt-4">
                <Link
                    to="/admin"
                    className="btn btn-secondary"
                >
                    ← Back to Dashboard
                </Link>
            </div>

        </div>
    );
}

export default AdminCustomers;