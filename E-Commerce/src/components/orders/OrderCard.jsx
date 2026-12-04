import { Link } from "react-router-dom";
import { useOrders } from "../../context/OrderContext";

function OrderCard({ order }) {

    const { cancelOrder } = useOrders();


    // =========================
    // CANCEL ORDER
    // =========================

    const handleCancelOrder = async () => {

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) {
            return;
        }

        await cancelOrder(order.id);
    };


    // =========================
    // STATUS BADGE
    // =========================

    const getStatusClass = () => {

        switch (order.status) {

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
    // PAYMENT STATUS BADGE
    // =========================

    const getPaymentStatusClass = () => {

        switch (order.paymentStatus) {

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


    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <div className="row align-items-center">

                    {/* =========================
                        ORDER INFORMATION
                    ========================= */}

                    <div className="col-md-8">

                        <h5 className="mb-2">

                            Order #{order.id}

                        </h5>


                        <p className="mb-1 text-muted">

                            Date:{" "}

                            {order.orderDate
                                ? new Date(
                                    order.orderDate
                                ).toLocaleString("en-IN")
                                : "N/A"
                            }

                        </p>


                        {/* ORDER STATUS */}

                        <p className="mb-1">

                            Status:

                            <span
                                className={`badge ${getStatusClass()} ms-2`}
                            >

                                {order.status}

                            </span>

                        </p>


                        {/* PAYMENT METHOD */}

                        <p className="mb-1">

                            Payment Method:

                            <span className="ms-2 fw-semibold">

                                {order.paymentMethod || "N/A"}

                            </span>

                        </p>


                        {/* PAYMENT STATUS */}

                        <p className="mb-1">

                            Payment Status:

                            <span
                                className={`badge ${getPaymentStatusClass()} ms-2`}
                            >

                                {order.paymentStatus || "N/A"}

                            </span>

                        </p>


                        {/* ITEMS */}

                        <p className="mb-0">

                            Items:{" "}

                            {order.items
                                ? order.items.length
                                : 0}

                        </p>

                    </div>


                    {/* =========================
                        PRICE + ACTIONS
                    ========================= */}

                    <div className="col-md-4 text-md-end mt-3 mt-md-0">

                        <h4 className="text-warning">

                            ₹
                            {Number(
                                order.totalAmount || 0
                            ).toLocaleString("en-IN")}

                        </h4>


                        <div className="d-flex justify-content-md-end gap-2 flex-wrap">

                            {/* VIEW DETAILS */}

                            <Link
                                to={`/orders/${order.id}`}
                                className="btn btn-dark"
                            >

                                View Details

                            </Link>


                            {/* CANCEL ORDER */}

                            {order.status === "PLACED" && (

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={handleCancelOrder}
                                >

                                    Cancel Order

                                </button>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default OrderCard;