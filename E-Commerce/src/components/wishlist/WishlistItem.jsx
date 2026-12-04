import {
    FaTrash,
    FaShoppingCart
} from "react-icons/fa";

import { useWishlist } from "../../context/WishlistContext";

import { useCart } from "../../context/CartContext";

function WishlistItem({ item }) {

    const {
        removeFromWishlist
    } = useWishlist();

    const {
        addToCart
    } = useCart();

    const handleAddToCart = () => {

        addToCart(item, 1);

        alert("Product added to cart");

    };

    return (

        <div className="card mb-3 shadow-sm border-0">

            <div className="row g-0 align-items-center">

                {/* Image */}

                <div className="col-md-3">

                    <img

                        src={item.image}

                        alt={item.name}

                        className="img-fluid rounded"

                        style={{

                            height: "160px",

                            width: "100%",

                            objectFit: "cover"

                        }}

                    />

                </div>

                {/* Details */}

                <div className="col-md-9">

                    <div className="card-body">

                        <div className="d-flex justify-content-between">

                            <h5 className="fw-bold">

                                {item.name}

                            </h5>

                            <button

                                className="btn btn-outline-danger btn-sm"

                                onClick={() =>
                                    removeFromWishlist(item.id)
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

                        <button

                            className="btn btn-dark mt-2"

                            onClick={handleAddToCart}

                        >

                            <FaShoppingCart className="me-2" />

                            Add To Cart

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default WishlistItem;