import { Link } from "react-router-dom";

import { useCart } from "../../context/CartContext";


function CartSummary() {


    const {
        cartItems,
        cartTotal
    } = useCart();

    const shipping = cartTotal > 999 ? 0 : 99;

    const finalTotal = cartTotal + shipping;

    return (

        <div className="card shadow-sm border-0">

            <div className="card-body">

                <h4 className="fw-bold mb-4">

                    Order Summary

                </h4>

                <div className="d-flex justify-content-between mb-3">

                    <span>
                        Items
                    </span>

                    <span className="fw-bold">

                        {cartItems.length}

                    </span>

                </div>

                <div className="d-flex justify-content-between mb-3">

                    <span>
                        Subtotal
                    </span>


                    <span>

                        ₹{cartTotal}

                    </span>


                </div>

                <div className="d-flex justify-content-between mb-3">

                    <span>
                        Shipping
                    </span>

                    <span className="text-success">


                        {shipping === 0
                            ? "Free"
                            : `₹${shipping}`}

                    </span>

                </div>

                <hr />

                <div className="d-flex justify-content-between">

                    <h5>
                        Total
                    </h5>


                    <h5 className="text-warning">

                        ₹{finalTotal}

                    </h5>

                </div>

                <Link

                    to="/checkout"

                    className="btn btn-warning w-100 mt-4"

                >

                    Proceed To Checkout

                </Link>

            </div>

        </div>

    );

}

export default CartSummary;