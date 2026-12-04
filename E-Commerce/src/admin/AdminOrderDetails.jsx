import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import API from "../api/api";

function AdminOrderDetails() {

    const { id } = useParams();

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(true);

    const [updatingStatus, setUpdatingStatus] =
        useState(false);

    const [cancelling, setCancelling] =
        useState(false);


    // =========================
    // LOAD ORDER
    // =========================

    useEffect(() => {

        loadOrder();

    }, [id]);


    const loadOrder = async () => {

        try {

            setLoading(true);

            const response = await API.get(
                `/orders/${id}`
            );

            console.log(
                "Admin order details:",
                response.data
            );

            setOrder(response.data);

        } catch (error) {

            console.error(
                "Error loading order:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================
    // GET STATUS CLASS
    // =========================

    const getStatusClass = () => {

        switch (order?.status) {

            case "PLACED":
                return "bg-warning text-dark";

            case "SHIPPED":
                return "bg-primary";

            case "DELIVERED":
                return "bg-success";

            case "CANCELLED":
                return "bg-danger";

            default:
                return "bg-secondary";
        }

    };


    // =========================
    // UPDATE ORDER STATUS
    // =========================

    const handleStatusChange = async (event) => {

        const newStatus = event.target.value;


        if (!order) {
            return;
        }


        if (newStatus === order.status) {
            return;
        }


        try {

            setUpdatingStatus(true);


            console.log(
                "Updating order:",
                order.id,
                newStatus
            );


            const response = await API.put(
                `/orders/admin/${order.id}/status?status=${newStatus}`
            );


            console.log(
                "Order status updated:",
                response.data
            );


            setOrder(response.data);


            alert(
                "Order status updated successfully."
            );


        } catch (error) {

            console.error(
                "Update status error:",
                error
            );


            alert(
                error.response?.data ||
                "Unable to update order status."
            );

        } finally {

            setUpdatingStatus(false);

        }

    };


    // =========================
    // CANCEL ORDER - ADMIN
    // =========================

    const handleCancelOrder = async () => {

        if (!order) {
            return;
        }


        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );


        if (!confirmCancel) {
            return;
        }


        try {

            setCancelling(true);


            console.log(
                "Admin cancelling order:",
                order.id
            );


            const response = await API.put(
                `/orders/admin/${order.id}/cancel`
            );


            console.log(
                "Order cancelled:",
                response.data
            );


            setOrder(response.data);


            alert(
                "Order cancelled successfully."
            );


        } catch (error) {

            console.error(
                "Cancel order error:",
                error
            );


            alert(
                error.response?.data ||
                "Unable to cancel order."
            );


        } finally {

            setCancelling(false);

        }

    };


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <div className="container py-5 text-center">

                <div
                    className="spinner-border text-warning"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading order details...
                </p>

            </div>

        );

    }


    // =========================
    // ORDER NOT FOUND
    // =========================

    if (!order) {

        return (

            <div className="container py-5 text-center">

                <h2>
                    Order Not Found
                </h2>


                <Link
                    to="/admin/orders"
                    className="btn btn-warning mt-3"
                >
                    Back to Orders
                </Link>

            </div>

        );

    }


    return (

        <div className="container py-5">


            {/* =========================
                HEADER
            ========================= */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold mb-1">
                        Admin Order Details
                    </h2>

                    <p className="text-muted mb-0">
                        Order #{order.id}
                    </p>

                </div>


                <Link
                    to="/admin/orders"
                    className="btn btn-secondary"
                >
                    ← Back to Orders
                </Link>

            </div>


            {/* =========================
                ORDER INFORMATION
            ========================= */}

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <h5 className="fw-bold mb-4">
                        Order Information
                    </h5>


                    <div className="row">


                        {/* ORDER ID */}

                        <div className="col-md-4 mb-3">

                            <p className="text-muted mb-1">
                                Order ID
                            </p>

                            <h5 className="fw-bold">
                                #{order.id}
                            </h5>

                        </div>


                        {/* DATE */}

                        <div className="col-md-4 mb-3">

                            <p className="text-muted mb-1">
                                Order Date
                            </p>

                            <h6>

                                {order.orderDate
                                    ? new Date(
                                        order.orderDate
                                    ).toLocaleString("en-IN")
                                    : "N/A"
                                }

                            </h6>

                        </div>


                        {/* TOTAL */}

                        <div className="col-md-4 mb-3">

                            <p className="text-muted mb-1">
                                Total Amount
                            </p>

                            <h5 className="fw-bold text-success">

                                ₹
                                {Number(
                                    order.totalAmount || 0
                                ).toLocaleString("en-IN")}

                            </h5>

                        </div>

                    </div>


                    <hr />


                    {/* =========================
                        STATUS MANAGEMENT
                    ========================= */}

                    <div className="row align-items-center">


                        <div className="col-md-4">

                            <p className="text-muted mb-2">
                                Current Status
                            </p>

                            <span
                                className={`badge ${getStatusClass()} fs-6`}
                            >
                                {order.status}
                            </span>

                        </div>


                        <div className="col-md-5">

                            <p className="text-muted mb-2">
                                Change Order Status
                            </p>


                            {order.status === "DELIVERED" ? (

                                <div>

                                    <select
                                        className="form-select"
                                        value={order.status}
                                        disabled
                                    >

                                        <option value="DELIVERED">
                                            DELIVERED
                                        </option>

                                    </select>


                                    <small className="text-muted">
                                        Delivered orders cannot be changed.
                                    </small>

                                </div>

                            ) : order.status === "CANCELLED" ? (

                                <div>

                                    <select
                                        className="form-select"
                                        value={order.status}
                                        disabled
                                    >

                                        <option value="CANCELLED">
                                            CANCELLED
                                        </option>

                                    </select>


                                    <small className="text-muted">
                                        Cancelled orders cannot be changed.
                                    </small>

                                </div>

                            ) : (

                                <select
                                    className="form-select"
                                    value={order.status}
                                    onChange={handleStatusChange}
                                    disabled={updatingStatus}
                                >

                                    <option value="PLACED">
                                        PLACED
                                    </option>

                                    <option value="SHIPPED">
                                        SHIPPED
                                    </option>

                                    <option value="DELIVERED">
                                        DELIVERED
                                    </option>

                                    <option value="CANCELLED">
                                        CANCELLED
                                    </option>

                                </select>

                            )}


                            {updatingStatus && (

                                <div className="mt-2">

                                    <small className="text-muted">

                                        Updating status...

                                    </small>

                                </div>

                            )}

                        </div>


                        {/* CANCEL BUTTON */}

                        <div className="col-md-3">

                            <p className="text-muted mb-2">
                                Order Action
                            </p>


                            {order.status === "PLACED" && (

                                <button
                                    className="btn btn-danger"
                                    onClick={
                                        handleCancelOrder
                                    }
                                    disabled={cancelling}
                                >

                                    {cancelling
                                        ? "Cancelling..."
                                        : "Cancel Order"
                                    }

                                </button>

                            )}


                            {order.status === "SHIPPED" && (

                                <button
                                    className="btn btn-danger"
                                    onClick={
                                        handleCancelOrder
                                    }
                                    disabled={cancelling}
                                >

                                    {cancelling
                                        ? "Cancelling..."
                                        : "Cancel Order"
                                    }

                                </button>

                            )}


                            {order.status === "DELIVERED" && (

                                <span className="text-muted">
                                    No actions available
                                </span>

                            )}


                            {order.status === "CANCELLED" && (

                                <span className="text-muted">
                                    Order cancelled
                                </span>

                            )}

                        </div>

                    </div>

                </div>

            </div>

            {/* =========================
    PAYMENT INFORMATION
========================= */}

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <h5 className="fw-bold mb-4">
                        Payment Information
                    </h5>

                    <div className="row">

                        {/* PAYMENT METHOD */}

                        <div className="col-md-4 mb-3">

                            <p className="text-muted mb-1">
                                Payment Method
                            </p>

                            <h6 className="fw-bold">
                                {order.paymentMethod || "N/A"}
                            </h6>

                        </div>


                        {/* PAYMENT STATUS */}

                        <div className="col-md-4 mb-3">

                            <p className="text-muted mb-1">
                                Payment Status
                            </p>

                            <span
                                className={
                                    order.paymentStatus === "PAID"
                                        ? "badge bg-success fs-6"
                                        : order.paymentStatus === "FAILED"
                                            ? "badge bg-danger fs-6"
                                            : order.paymentStatus === "PENDING"
                                                ? "badge bg-warning text-dark fs-6"
                                                : "badge bg-secondary fs-6"
                                }
                            >
                                {order.paymentStatus || "N/A"}
                            </span>

                        </div>


                        {/* RAZORPAY ORDER ID */}

                        <div className="col-md-4 mb-3">

                            <p className="text-muted mb-1">
                                Razorpay Order ID
                            </p>

                            <h6 className="fw-bold text-break">

                                {order.razorpayOrderId || "N/A"}

                            </h6>

                        </div>

                    </div>


                    <hr />


                    {/* RAZORPAY PAYMENT ID */}

                    <div className="row">

                        <div className="col-md-12">

                            <p className="text-muted mb-1">
                                Razorpay Payment ID
                            </p>

                            <h6 className="fw-bold text-break">

                                {order.razorpayPaymentId || "N/A"}

                            </h6>

                        </div>

                    </div>

                </div>

            </div>


            {/* =========================
                CUSTOMER INFORMATION
            ========================= */}

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <h5 className="fw-bold mb-4">
                        Customer Information
                    </h5>


                    <div className="row">


                        <div className="col-md-6">

                            <p className="text-muted mb-1">
                                Customer Name
                            </p>

                            <h6>
                                {order.user?.name || "N/A"}
                            </h6>

                        </div>


                        <div className="col-md-6">

                            <p className="text-muted mb-1">
                                Customer Email
                            </p>

                            <h6>
                                {order.user?.email || "N/A"}
                            </h6>

                        </div>

                    </div>

                </div>

            </div>


            {/* =========================
                ORDERED PRODUCTS
            ========================= */}

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <h5 className="fw-bold mb-4">
                        Ordered Products
                    </h5>


                    <div className="table-responsive">

                        <table className="table table-bordered align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>
                                        Product
                                    </th>

                                    <th>
                                        Price
                                    </th>

                                    <th>
                                        Quantity
                                    </th>

                                    <th>
                                        Total
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {order.items?.map(
                                    (item) => (

                                        <tr
                                            key={item.id}
                                        >


                                            {/* PRODUCT */}

                                            <td>

                                                <div className="d-flex align-items-center">

                                                    {item.product?.image && (

                                                        <img
                                                            src={
                                                                item.product.image
                                                            }
                                                            alt={
                                                                item.product.name
                                                            }
                                                            width="60"
                                                            height="60"
                                                            className="rounded me-3"
                                                            style={{
                                                                objectFit:
                                                                    "cover"
                                                            }}
                                                        />

                                                    )}


                                                    <span className="fw-semibold">

                                                        {item.product?.name ||
                                                            item.name ||
                                                            "Product"
                                                        }

                                                    </span>

                                                </div>

                                            </td>


                                            {/* PRICE */}

                                            <td>

                                                ₹
                                                {Number(
                                                    item.price ??
                                                    item.product?.price ??
                                                    0
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}

                                            </td>


                                            {/* QUANTITY */}

                                            <td>

                                                {item.quantity}

                                            </td>


                                            {/* TOTAL */}

                                            <td className="fw-semibold">

                                                ₹
                                                {(
                                                    Number(
                                                        item.price ??
                                                        item.product?.price ??
                                                        0
                                                    ) *
                                                    Number(
                                                        item.quantity || 0
                                                    )
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>


            {/* =========================
                FINAL TOTAL
            ========================= */}

            <div className="card shadow-sm">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center">

                        <h5 className="mb-0 fw-bold">
                            Order Total
                        </h5>

                        <h3 className="mb-0 text-success fw-bold">

                            ₹
                            {Number(
                                order.totalAmount || 0
                            ).toLocaleString(
                                "en-IN"
                            )}

                        </h3>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default AdminOrderDetails;