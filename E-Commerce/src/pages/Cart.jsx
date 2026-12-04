import { useNavigate } from "react-router-dom";

import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";


function Cart() {

    const navigate = useNavigate();


    const {
        cartItems,
        cartTotal,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        loading
    } = useCart();


    const {
        user,
        isAuthenticated
    } = useAuth();



    // =========================
    // CHECKOUT
    // =========================

    const handleCheckout = () => {

        // Check login
        if (!isAuthenticated || !user?.id) {

            alert("Please login first.");

            navigate("/login");

            return;
        }


        // Check cart
        if (cartItems.length === 0) {

            alert("Your cart is empty.");

            return;
        }


        // Go to checkout page
        navigate("/checkout");
    };



    // =========================
    // EMPTY CART
    // =========================

    if (!loading && cartItems.length === 0) {

        return (

            <div className="container py-5">

                <div className="text-center py-5">

                    <h2 className="fw-bold mb-3">
                        Your Cart is Empty
                    </h2>


                    <p className="text-muted mb-4">
                        Add some products to your cart.
                    </p>


                    <button
                        className="btn btn-warning"
                        onClick={() =>
                            navigate("/products")
                        }
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>

        );
    }



    // =========================
    // CART PAGE
    // =========================

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">
                Shopping Cart
            </h2>


            {loading ? (

                // =========================
                // LOADING
                // =========================

                <div className="text-center py-5">

                    <div
                        className="spinner-border text-warning"
                        role="status"
                    ></div>


                    <p className="mt-3">
                        Loading cart...
                    </p>

                </div>

            ) : (

                <div className="row">


                    {/* =========================
                        CART ITEMS
                    ========================= */}

                    <div className="col-lg-8">


                        {cartItems.map((item) => (

                            <div
                                className="card shadow-sm mb-3"
                                key={item.id}
                            >

                                <div className="card-body">

                                    <div className="row align-items-center">


                                        {/* =========================
                                            IMAGE
                                        ========================= */}

                                        <div className="col-md-2">

                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="img-fluid rounded"
                                                style={{
                                                    height: "100px",
                                                    width: "100%",
                                                    objectFit: "cover"
                                                }}
                                            />

                                        </div>



                                        {/* =========================
                                            PRODUCT INFO
                                        ========================= */}

                                        <div className="col-md-4">

                                            <h5 className="fw-bold">
                                                {item.name}
                                            </h5>


                                            <small className="text-muted">
                                                {item.category}
                                            </small>


                                            <p className="text-warning fw-bold mt-2 mb-0">
                                                ₹{item.price}
                                            </p>

                                        </div>



                                        {/* =========================
                                            QUANTITY
                                        ========================= */}

                                        <div className="col-md-3">

                                            <div className="d-flex align-items-center">


                                                <button
                                                    className="btn btn-outline-dark btn-sm"
                                                    onClick={() =>
                                                        decreaseQuantity(item.id)
                                                    }
                                                    disabled={
                                                        item.quantity <= 1
                                                    }
                                                >

                                                    <FaMinus />

                                                </button>


                                                <span className="mx-3 fw-bold">
                                                    {item.quantity}
                                                </span>


                                                <button
                                                    className="btn btn-outline-dark btn-sm"
                                                    onClick={() =>
                                                        increaseQuantity(item.id)
                                                    }
                                                >

                                                    <FaPlus />

                                                </button>

                                            </div>

                                        </div>



                                        {/* =========================
                                            REMOVE
                                        ========================= */}

                                        <div className="col-md-2 text-end">

                                            <button
                                                className="btn btn-outline-danger"
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                            >

                                                <FaTrash />

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>



                    {/* =========================
                        CART SUMMARY
                    ========================= */}

                    <div className="col-lg-4">

                        <div className="card shadow">

                            <div className="card-body p-4">


                                <h4 className="fw-bold">
                                    Cart Summary
                                </h4>


                                <hr />



                                {/* ITEMS */}

                                <div className="d-flex justify-content-between mb-3">

                                    <span>
                                        Items
                                    </span>


                                    <span>

                                        {cartItems.reduce(
                                            (total, item) =>
                                                total + item.quantity,
                                            0
                                        )}

                                    </span>

                                </div>



                                {/* SUBTOTAL */}

                                <div className="d-flex justify-content-between mb-3">

                                    <span>
                                        Subtotal
                                    </span>


                                    <span>
                                        ₹{cartTotal}
                                    </span>

                                </div>



                                {/* DELIVERY */}

                                <div className="d-flex justify-content-between mb-3">

                                    <span>
                                        Delivery
                                    </span>


                                    <span className="text-success">
                                        Free
                                    </span>

                                </div>



                                <hr />



                                {/* TOTAL */}

                                <div className="d-flex justify-content-between mb-4">

                                    <h5 className="fw-bold">
                                        Total
                                    </h5>


                                    <h5 className="fw-bold text-warning">
                                        ₹{cartTotal}
                                    </h5>

                                </div>



                                {/* =========================
                                    CHECKOUT BUTTON
                                ========================= */}

                                <button
                                    className="btn btn-warning w-100 btn-lg"
                                    onClick={handleCheckout}
                                    disabled={loading}
                                >

                                    Proceed to Checkout

                                </button>



                                {/* =========================
                                    CONTINUE SHOPPING
                                ========================= */}

                                <button
                                    className="btn btn-outline-dark w-100 mt-2"
                                    onClick={() =>
                                        navigate("/products")
                                    }
                                >

                                    Continue Shopping

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}


export default Cart;