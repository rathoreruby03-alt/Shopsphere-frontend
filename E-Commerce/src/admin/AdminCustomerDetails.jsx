import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/api";

function AdminCustomerDetails() {
    const { id } = useParams();

    const [customer, setCustomer] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCustomer();
    }, [id]);

    const loadCustomer = async () => {
        try {
            setLoading(true);

            // Get all customers
            const customerResponse =
                await API.get("/users/admin/customers");

            const selectedCustomer =
                customerResponse.data.find(
                    (item) =>
                        Number(item.id) === Number(id)
                );

            if (!selectedCustomer) {
                alert("Customer not found.");
                return;
            }

            setCustomer(selectedCustomer);

            // Get customer's orders
            const ordersResponse =
                await API.get(
                    `/users/admin/customers/${id}/orders`
                );

            setOrders(ordersResponse.data || []);

        } catch (error) {
            console.error(
                "Error loading customer details:",
                error
            );

            alert(
                error.response?.data ||
                "Unable to load customer details."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div
                    className="spinner-border text-warning"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading customer details...
                </p>
            </div>
        );
    }

    if (!customer) {
        return (
            <div className="container py-5 text-center">

                <h3>
                    Customer not found
                </h3>

                <Link
                    to="/admin/customers"
                    className="btn btn-secondary mt-3"
                >
                    Back to Customers
                </Link>

            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h1 className="fw-bold">
                        Customer Details
                    </h1>

                    <p className="text-muted mb-0">
                        View customer information and orders.
                    </p>
                </div>

                <Link
                    to="/admin/customers"
                    className="btn btn-secondary"
                >
                    ← Customers
                </Link>

            </div>

            {/* Customer Information */}
            <div className="card shadow-sm mb-5">

                <div className="card-body p-4">

                    <h4 className="fw-bold mb-4">
                        Customer Information
                    </h4>

                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <p className="text-muted mb-1">
                                Customer ID
                            </p>

                            <h5>
                                #{customer.id}
                            </h5>
                        </div>

                        <div className="col-md-4 mb-3">
                            <p className="text-muted mb-1">
                                Name
                            </p>

                            <h5>
                                {customer.name}
                            </h5>
                        </div>

                        <div className="col-md-4 mb-3">
                            <p className="text-muted mb-1">
                                Email
                            </p>

                            <h5>
                                {customer.email}
                            </h5>
                        </div>

                    </div>

                    <div className="mt-2">

                        <span className="badge bg-success">
                            {customer.role}
                        </span>

                    </div>

                </div>

            </div>

            {/* Orders */}
            <div className="mb-4">

                <h3 className="fw-bold">
                    Customer Orders
                </h3>

                <p className="text-muted">
                    Total Orders: {orders.length}
                </p>

            </div>

            {orders.length === 0 ? (

                <div className="card shadow-sm">

                    <div className="card-body text-center py-5">

                        <h5>
                            No orders found
                        </h5>

                        <p className="text-muted mb-0">
                            This customer has not placed any orders yet.
                        </p>

                    </div>

                </div>

            ) : (

                <div className="table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>
                                <th>Order ID</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {orders.map((order) => (

                                <tr key={order.id}>

                                    <td>
                                        #{order.id}
                                    </td>

                                    <td>
                                        {order.orderDate
                                            ? new Date(
                                                order.orderDate
                                            ).toLocaleDateString()
                                            : "N/A"}
                                    </td>

                                    <td>
                                        ₹{order.totalAmount}
                                    </td>

                                    <td>
                                        <span
                                            className={
                                                order.status === "PLACED"
                                                    ? "badge bg-warning text-dark"
                                                    : order.status === "SHIPPED"
                                                    ? "badge bg-primary"
                                                    : order.status === "DELIVERED"
                                                    ? "badge bg-success"
                                                    : "badge bg-danger"
                                            }
                                        >
                                            {order.status}
                                        </span>
                                    </td>

                                    <td>
                                        <Link
                                            to={`/admin/orders/${order.id}`}
                                            className="btn btn-sm btn-primary"
                                        >
                                            View Details
                                        </Link>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default AdminCustomerDetails;