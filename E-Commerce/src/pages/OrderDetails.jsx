import { Link, useParams } from "react-router-dom";

import { useOrders } from "../context/OrderContext";

function OrderDetails() {

    const { id } = useParams();

    const { getOrder, loading } = useOrders();

    const order = getOrder(Number(id));


    // =========================
    // STATUS CLASS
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
    // PAYMENT STATUS CLASS
    // =========================

    const getPaymentStatusClass = () => {

        switch (order?.paymentStatus) {

            case "PAID":
                return "bg-success";

            case "FAILED":
                return "bg-danger";

            case "PENDING":
                return "bg-warning text-dark";

            default:
                return "bg-secondary";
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
                    Loading order...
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
                    to="/orders"
                    className="btn btn-warning mt-3"
                >

                    Back to Orders

                </Link>

            </div>

        );

    }


    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">

                Order Details

            </h2>


            <div className="card shadow-sm">

                <div className="card-body">


                    {/* =========================
                        ORDER + PAYMENT INFORMATION
                    ========================= */}

                    <div className="row mb-4">

                        {/* ORDER INFORMATION */}

                        <div className="col-md-6">

                            <h5 className="mb-3">
                                Order Information
                            </h5>


                            <p>

                                <strong>
                                    Order ID:
                                </strong>{" "}

                                #{order.id}

                            </p>


                            <p>

                                <strong>
                                    Order Date:
                                </strong>{" "}

                                {order.orderDate
                                    ? new Date(
                                        order.orderDate
                                    ).toLocaleString("en-IN")
                                    : "N/A"
                                }

                            </p>


                            <p>

                                <strong>
                                    Order Status:
                                </strong>{" "}

                                <span
                                    className={`badge ${getStatusClass()}`}
                                >

                                    {order.status}

                                </span>

                            </p>

                        </div>


                        {/* PAYMENT INFORMATION */}

                        <div className="col-md-6">

                            <h5 className="mb-3">
                                Payment Information
                            </h5>


                            <p>

                                <strong>
                                    Payment Method:
                                </strong>{" "}

                                {order.paymentMethod || "N/A"}

                            </p>


                            <p>

                                <strong>
                                    Payment Status:
                                </strong>{" "}

                                <span
                                    className={`badge ${getPaymentStatusClass()}`}
                                >

                                    {order.paymentStatus || "N/A"}

                                </span>

                            </p>


                            {/* RAZORPAY ORDER ID */}

                            {order.razorpayOrderId && (

                                <p>

                                    <strong>
                                        Razorpay Order ID:
                                    </strong>{" "}

                                    <small className="text-muted">
                                        {order.razorpayOrderId}
                                    </small>

                                </p>

                            )}


                            {/* RAZORPAY PAYMENT ID */}

                            {order.razorpayPaymentId && (

                                <p>

                                    <strong>
                                        Razorpay Payment ID:
                                    </strong>{" "}

                                    <small className="text-muted">
                                        {order.razorpayPaymentId}
                                    </small>

                                </p>

                            )}

                        </div>

                    </div>


                    <hr />


                    {/* =========================
                        CUSTOMER
                    ========================= */}

                    <div className="mb-4">

                        <h5 className="mb-3">
                            Customer
                        </h5>


                        <p>

                            <strong>
                                Name:
                            </strong>{" "}

                            {order.user?.name || "N/A"}

                        </p>


                        <p>

                            <strong>
                                Email:
                            </strong>{" "}

                            {order.user?.email || "N/A"}

                        </p>

                    </div>


                    <hr />


                    {/* =========================
                        PRODUCTS
                    ========================= */}

                    <h5 className="mb-3">

                        Ordered Products

                    </h5>


                    <div className="table-responsive">

                        <table className="table table-bordered align-middle">

                            <thead className="table-light">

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
                                    (item) => {

                                        const product =
                                            item.product;

                                        const itemTotal =
                                            Number(
                                                item.price || 0
                                            ) *
                                            Number(
                                                item.quantity || 0
                                            );


                                        return (

                                            <tr
                                                key={item.id}
                                            >

                                                <td>

                                                    <div className="d-flex align-items-center">

                                                        {product?.image && (

                                                            <img
                                                                src={
                                                                    product.image
                                                                }
                                                                alt={
                                                                    product.name
                                                                }
                                                                width="70"
                                                                height="70"
                                                                className="rounded me-3"
                                                                style={{
                                                                    objectFit:
                                                                        "cover"
                                                                }}
                                                            />

                                                        )}


                                                        <span>

                                                            {product?.name ||
                                                                "Product"}

                                                        </span>

                                                    </div>

                                                </td>


                                                <td>

                                                    ₹
                                                    {Number(
                                                        item.price || 0
                                                    ).toLocaleString(
                                                        "en-IN"
                                                    )}

                                                </td>


                                                <td>

                                                    {item.quantity}

                                                </td>


                                                <td>

                                                    ₹
                                                    {itemTotal.toLocaleString(
                                                        "en-IN"
                                                    )}

                                                </td>

                                            </tr>

                                        );

                                    }
                                )}

                            </tbody>

                        </table>

                    </div>


                    <hr />


                    {/* =========================
                        PRICE SUMMARY
                    ========================= */}

                    <div className="row justify-content-end">

                        <div className="col-md-4">

                            <h5 className="mb-3">
                                Price Summary
                            </h5>


                            <div className="d-flex justify-content-between mb-2">

                                <span>
                                    Subtotal:
                                </span>

                                <span>
                                    ₹
                                    {Number(
                                        order.totalAmount || 0
                                    ).toLocaleString(
                                        "en-IN"
                                    )}
                                </span>

                            </div>


                            <div className="d-flex justify-content-between mb-2">

                                <span>
                                    Shipping:
                                </span>

                                <span className="text-success">
                                    Free
                                </span>

                            </div>


                            <hr />


                            <div className="d-flex justify-content-between">

                                <h4>
                                    Total:
                                </h4>

                                <h4 className="text-warning">

                                    ₹
                                    {Number(
                                        order.totalAmount || 0
                                    ).toLocaleString(
                                        "en-IN"
                                    )}

                                </h4>

                            </div>

                        </div>

                    </div>


                    {/* =========================
                        BACK BUTTON
                    ========================= */}

                    <div className="mt-4">

                        <Link
                            to="/orders"
                            className="btn btn-secondary"
                        >

                            Back to Orders

                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default OrderDetails;