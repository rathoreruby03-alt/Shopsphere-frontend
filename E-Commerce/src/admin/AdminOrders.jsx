import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

function AdminOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAllOrders();
    }, []);

    const loadAllOrders = async () => {

        try {

            const response = await API.get(
                "/orders/admin/all"
            );

            console.log(
                "All orders:",
                response.data
            );

            setOrders(response.data || []);

        } catch (error) {

            console.error(
                "Error loading admin orders:",
                error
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
                    Loading all orders...
                </p>

            </div>
        );

    }


    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">
                Admin - All Orders
            </h2>


            {orders.length === 0 ? (

                <div className="text-center py-5">

                    <h4>
                        No Orders Found
                    </h4>

                </div>

            ) : (

                <div className="table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>

                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Total</th>
                                <th>Payment Method</th>
                                <th>Payment Status</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>

                            </tr>

                        </thead>


                        <tbody>

                            {orders.map((order) => (

                                <tr key={order.id}>

                                    <td>
                                        #{order.id}
                                    </td>


                                    <td>
                                        {order.user?.name || "N/A"}
                                    </td>


                                    <td>
                                        {order.user?.email || "N/A"}
                                    </td>


                                    <td>
                                        ₹{order.totalAmount}
                                    </td>


                                    {/* Payment Method */}
                                    <td>

                                        {order.paymentMethod || "N/A"}

                                    </td>


                                    {/* Payment Status */}
                                    <td>

                                        <span
                                            className={
                                                order.paymentStatus === "PAID"
                                                    ? "badge bg-success"
                                                    : order.paymentStatus === "FAILED"
                                                        ? "badge bg-danger"
                                                        : order.paymentStatus === "PENDING"
                                                            ? "badge bg-warning text-dark"
                                                            : "badge bg-secondary"
                                            }
                                        >
                                            {order.paymentStatus || "N/A"}
                                        </span>

                                    </td>


                                    {/* Order Status */}
                                    <td>

                                        <span
                                            className={
                                                order.status === "PLACED"
                                                    ? "badge bg-warning text-dark"
                                                    : order.status === "SHIPPED"
                                                        ? "badge bg-primary"
                                                        : order.status === "DELIVERED"
                                                            ? "badge bg-success"
                                                            : order.status === "CANCELLED"
                                                                ? "badge bg-danger"
                                                                : "badge bg-secondary"
                                            }
                                        >
                                            {order.status}
                                        </span>

                                    </td>


                                    <td>

                                        {order.orderDate
                                            ? new Date(
                                                order.orderDate
                                            ).toLocaleString("en-IN")
                                            : "N/A"
                                        }

                                    </td>


                                    <td>

                                        <Link
                                            to={`/admin/orders/${order.id}`}
                                            className="btn btn-dark btn-sm"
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

export default AdminOrders;