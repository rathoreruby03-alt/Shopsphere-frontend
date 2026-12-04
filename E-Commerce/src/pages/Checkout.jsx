import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import API from "../api/api";

function Checkout() {

    const navigate = useNavigate();

    const {
        cartItems,
        cartTotal,
        clearCart
    } = useCart();

    const {
        user,
        isAuthenticated
    } = useAuth();

    const [loading, setLoading] = useState(false);


    // =========================
    // CHECK LOGIN
    // =========================

    if (!isAuthenticated || !user?.id) {

        return (
            <div className="container py-5 text-center">

                <h3>
                    Please login to continue.
                </h3>

                <button
                    className="btn btn-warning mt-3"
                    onClick={() => navigate("/login")}
                >
                    Login
                </button>

            </div>
        );
    }


    // =========================
    // EMPTY CART
    // =========================

    if (cartItems.length === 0) {

        return (
            <div className="container py-5 text-center">

                <h3>
                    Your cart is empty.
                </h3>

                <button
                    className="btn btn-warning mt-3"
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>

            </div>
        );
    }


    // =========================
    // LOAD RAZORPAY
    // =========================

    const loadRazorpay = () => {

        return new Promise((resolve) => {

            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement("script");

            script.src =
                "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => {
                resolve(true);
            };

            script.onerror = () => {
                resolve(false);
            };

            document.body.appendChild(script);
        });
    };


    // =========================
    // PAYMENT
    // =========================

    const handlePayment = async () => {

        try {

            setLoading(true);


            // --------------------------------
            // Load Razorpay Checkout
            // --------------------------------

            const razorpayLoaded =
                await loadRazorpay();

            if (!razorpayLoaded) {

                alert(
                    "Unable to load Razorpay. Please check your internet connection."
                );

                return;
            }

            // --------------------------------
            // Create Razorpay Order
            // --------------------------------

            const response =
                await API.post(`/payment/create-order?userId=${user.id}`);


            console.log(
                "Razorpay order:",
                response.data
            );


            const razorpayOrder =
                typeof response.data === "string"
                    ? JSON.parse(response.data)
                    : response.data;


            // --------------------------------
            // Razorpay Options
            // --------------------------------

            const options = {

                key: import.meta.env.VITE_RAZORPAY_KEY_ID,

                amount: razorpayOrder.amount,

                currency: razorpayOrder.currency,

                name: "ShopSphere",

                description:
                    "ShopSphere Order Payment",

                order_id:
                    razorpayOrder.id,


                handler: async function (paymentResponse) {

                    try {

                        console.log(
                            "Payment successful:",
                            paymentResponse
                        );


                        // --------------------------------
                        // Verify payment with backend
                        // --------------------------------

                        const verifyResponse =
                            await API.post(
                                `/payment/verify?userId=${user.id}`,
                                {
                                    razorpayOrderId:
                                        paymentResponse.razorpay_order_id,

                                    razorpayPaymentId:
                                        paymentResponse.razorpay_payment_id,

                                    razorpaySignature:
                                        paymentResponse.razorpay_signature
                                }
                            );


                        console.log(
                            "Payment verified:",
                            verifyResponse.data
                        );


                        // --------------------------------
                        // Clear React cart
                        // --------------------------------

                        clearCart();


                        alert(
                            "Payment successful! Order placed successfully."
                        );


                        // --------------------------------
                        // Go to My Orders
                        // --------------------------------

                        navigate("/orders");

                    } catch (error) {

                        console.error(
                            "Payment verification error:",
                            error
                        );

                        alert(
                            error.response?.data ||
                            "Payment verification failed."
                        );

                    } finally {

                        setLoading(false);

                    }
                },


                prefill: {

                    name:
                        user?.name || "",

                    email:
                        user?.email || ""
                },


                theme: {

                    color: "#ffc107"

                }
            };


            // --------------------------------
            // Open Razorpay
            // --------------------------------

            const razorpay =
                new window.Razorpay(options);


            razorpay.on(
                "payment.failed",
                function (response) {

                    console.error(
                        "Payment failed:",
                        response.error
                    );

                    alert(
                        response.error?.description ||
                        "Payment failed."
                    );

                    setLoading(false);
                }
            );


            razorpay.open();


        } catch (error) {

            console.error(
                "Payment error:",
                error
            );

            alert(
                error.response?.data ||
                "Unable to start payment."
            );

            setLoading(false);
        }
    };


    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">
                Checkout
            </h2>


            <div className="row">


                {/* =========================
                    ORDER ITEMS
                ========================= */}

                <div className="col-md-8">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Order Items
                            </h4>


                            {cartItems.map((item) => (

                                <div
                                    key={item.id}
                                    className="d-flex align-items-center border-bottom py-3"
                                >

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        width="80"
                                        height="80"
                                        className="rounded me-3"
                                        style={{
                                            objectFit: "cover"
                                        }}
                                    />


                                    <div className="flex-grow-1">

                                        <h5 className="mb-1">
                                            {item.name}
                                        </h5>

                                        <p className="mb-1">

                                            ₹
                                            {item.price?.toLocaleString(
                                                "en-IN"
                                            )}

                                        </p>

                                        <small className="text-muted">

                                            Quantity:{" "}
                                            {item.quantity}

                                        </small>

                                    </div>


                                    <strong>

                                        ₹
                                        {(
                                            item.price *
                                            item.quantity
                                        ).toLocaleString(
                                            "en-IN"
                                        )}

                                    </strong>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>


                {/* =========================
                    SUMMARY
                ========================= */}

                <div className="col-md-4">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Order Summary
                            </h4>


                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Items
                                </span>

                                <strong>

                                    {cartItems.reduce(
                                        (total, item) =>
                                            total +
                                            item.quantity,
                                        0
                                    )}

                                </strong>

                            </div>


                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Subtotal
                                </span>

                                <strong>

                                    ₹
                                    {cartTotal.toLocaleString(
                                        "en-IN"
                                    )}

                                </strong>

                            </div>


                            <div className="d-flex justify-content-between mb-3">

                                <span>
                                    Shipping
                                </span>

                                <span className="text-success">
                                    Free
                                </span>

                            </div>


                            <hr />


                            <div className="d-flex justify-content-between">

                                <h4>
                                    Total
                                </h4>

                                <h4 className="text-warning">

                                    ₹
                                    {cartTotal.toLocaleString(
                                        "en-IN"
                                    )}

                                </h4>

                            </div>


                            {/* =========================
                                PAY NOW
                            ========================= */}

                            <button
                                className="btn btn-warning w-100 mt-4"
                                onClick={handlePayment}
                                disabled={loading}
                            >

                                {loading
                                    ? "Processing Payment..."
                                    : `Pay ₹${cartTotal.toLocaleString("en-IN")}`
                                }

                            </button>


                            <button
                                className="btn btn-secondary w-100 mt-2"
                                onClick={() =>
                                    navigate("/cart")
                                }
                                disabled={loading}
                            >
                                Back to Cart
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default Checkout;