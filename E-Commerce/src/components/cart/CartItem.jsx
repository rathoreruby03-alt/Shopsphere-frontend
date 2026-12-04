import { FaTrash } from "react-icons/fa";

import { useCart } from "../../context/CartContext";


function CartItem({ item }) {

    const {
        increaseQuantity,
        decreaseQuantity,
        removeFromCart
    } = useCart();

    return (

        <div className="card mb-3 shadow-sm border-0">

            <div className="row g-0 align-items-center">


                <div className="col-md-3">

                    <img

                        src={item.image}

                        alt={item.name}

                        className="img-fluid rounded"

                        style={{

                            height: "150px",

                            width: "100%",

                            objectFit: "cover"

                        }}

                    />

                </div>

                {/* Product Details */}

                <div className="col-md-9">

                    <div className="card-body">

                        <div className="d-flex justify-content-between">

                            <h5 className="fw-bold">

                                {item.name}

                            </h5>

                            <button

                                className="btn btn-outline-danger btn-sm"

                                onClick={() =>
                                    removeFromCart(item.id)
                                }

                            >

                                <FaTrash />

                            </button>

                        </div>

                        <p className="text-muted">

                            {item.category}

                        </p>

                        <h5 className="text-warning">

                            ₹{item.price}

                        </h5>

                        {/* Quantity Controls */}

                        <div className="d-flex align-items-center gap-3 mt-3">



                            <button

                                className="btn btn-outline-dark"

                                onClick={() =>
                                    decreaseQuantity(item.id)
                                }

                            >

                                -

                            </button>

                            <span className="fw-bold">

                                {item.quantity}

                            </span>

                            <button

                                className="btn btn-outline-dark"

                                onClick={() =>
                                    increaseQuantity(item.id)
                                }

                            >

                                +

                            </button>

                        </div>

                        <p className="mt-3 mb-0">

                            Subtotal:

                            <strong className="ms-2">

                                ₹{item.price * item.quantity}

                            </strong>


                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CartItem;