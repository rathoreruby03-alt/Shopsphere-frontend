import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function AdminDashboard() {
    const { user } = useAuth();

    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
        loadCustomers();
    }, []);

    // Load all customer orders
    const loadOrders = async () => {
        try {
            setLoading(true);

            const response = await API.get("/orders/admin/all");

            console.log("Admin dashboard orders:", response.data);

            setOrders(response.data || []);
        } catch (error) {
            console.error("Error loading orders:", error);
        } finally {
            setLoading(false);
        }
    };

    // Load all customers
    const loadCustomers = async () => {
        try {
            const response = await API.get("/users/admin/customers");

            console.log("Admin dashboard customers:", response.data);

            setCustomers(response.data || []);
        } catch (error) {
            console.error("Error loading customers:", error);
        }
    };

    // Order statistics
    const totalOrders = orders.length;

    const placedOrders = orders.filter(
        (order) => order.status === "PLACED"
    ).length;

    const shippedOrders = orders.filter(
        (order) => order.status === "SHIPPED"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "DELIVERED"
    ).length;

    const cancelledOrders = orders.filter(
        (order) => order.status === "CANCELLED"
    ).length;

    // Customer statistics
    const totalCustomers = customers.length;

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div
                    className="spinner-border text-warning"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Dashboard Header */}
            <div className="mb-5">
                <h1 className="fw-bold">
                    Admin Dashboard
                </h1>

                <p className="text-muted">
                    Welcome, {user?.name || "Admin"}
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="row g-4 mb-5">

                {/* Total Orders */}
                <div className="col-md-6 col-lg">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">
                                Total Orders
                            </p>

                            <h2 className="fw-bold">
                                {totalOrders}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Total Customers */}
                <div className="col-md-6 col-lg">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">
                                Total Customers
                            </p>

                            <h2 className="fw-bold">
                                {totalCustomers}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Placed Orders */}
                <div className="col-md-6 col-lg">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">
                                Placed
                            </p>

                            <h2 className="fw-bold text-warning">
                                {placedOrders}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Shipped Orders */}
                <div className="col-md-6 col-lg">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">
                                Shipped
                            </p>

                            <h2 className="fw-bold text-primary">
                                {shippedOrders}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Delivered Orders */}
                <div className="col-md-6 col-lg">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">
                                Delivered
                            </p>

                            <h2 className="fw-bold text-success">
                                {deliveredOrders}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Cancelled Orders */}
                <div className="col-md-6 col-lg">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <p className="text-muted mb-2">
                                Cancelled
                            </p>

                            <h2 className="fw-bold text-danger">
                                {cancelledOrders}
                            </h2>
                        </div>
                    </div>
                </div>

            </div>

            {/* Admin Management Sections */}
            <div className="row g-4">

                {/* Orders */}
                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-body text-center p-4">

                            <h3 className="fw-bold mb-3">
                                Orders
                            </h3>

                            <p className="text-muted">
                                View and manage customer orders.
                            </p>

                            <Link
                                to="/admin/orders"
                                className="btn btn-warning"
                            >
                                Manage Orders
                            </Link>

                        </div>
                    </div>
                </div>

                {/* Products */}
                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-body text-center p-4">

                            <h3 className="fw-bold mb-3">
                                Products
                            </h3>

                            <p className="text-muted">
                                Manage ShopSphere products.
                            </p>

                            <Link
                                to="/admin/products"
                                className="btn btn-warning"
                            >
                                Manage Products
                            </Link>

                        </div>
                    </div>
                </div>

                {/* Customers */}
                <div className="col-md-4">
                    <div className="card shadow-sm h-100">
                        <div className="card-body text-center p-4">

                            <h3 className="fw-bold mb-3">
                                Customers
                            </h3>

                            <p className="text-muted">
                                View registered customers.
                            </p>

                            <Link
                                to="/admin/customers"
                                className="btn btn-warning"
                            >
                                View Customers
                            </Link>

                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;