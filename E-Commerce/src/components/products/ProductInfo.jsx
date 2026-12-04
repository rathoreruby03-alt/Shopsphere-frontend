import {
    FaStar,
    FaShoppingCart,
    FaHeart
} from "react-icons/fa";

import QuantitySelector from "./QuantitySelector";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

function ProductInfo({
    product,
    quantity,
    setQuantity
}) {

    const { addToCart } = useCart();

    const {
        addToWishlist,
        removeFromWishlist,
        isInWishlist
    } = useWishlist();

    const wishlistStatus =
        isInWishlist(product.id);

    const handleAddToCart = async () => {
        const success = await addToCart(product, quantity);
        if (success) {
            alert("Product added to cart!");
        }
    };

    const handleWishlist = () => {

        if (wishlistStatus) {

            removeFromWishlist(product.id);

            alert("Removed from wishlist");

        }

        else {

            addToWishlist(product);

            alert("Added to wishlist");

        }

    };

    return (

        <div>


            <small className="text-muted">
                {product.category}
            </small>

            <h1 className="fw-bold mt-2">
                {product.name}
            </h1>

            <div className="d-flex align-items-center gap-2 mb-3">

                <FaStar className="text-warning" />

                <span>
                    {product.rating}
                </span>

            </div>

            <h2 className="text-warning fw-bold">
                ₹{product.price}
            </h2>

            <p className="text-muted mt-3">

                {product.description}

            </p>

            <p>

                Stock:

                <span className="text-success fw-bold ms-2">

                    {product.stock} Available

                </span>

            </p>

            <div className="my-4">

                <h6>
                    Quantity
                </h6>

                <QuantitySelector

                    quantity={quantity}

                    setQuantity={setQuantity}
                />

            </div>

            <div className="d-flex gap-3">

                <button

                    className="btn btn-warning btn-lg"

                    onClick={handleAddToCart}

                >

                    <FaShoppingCart className="me-2" />

                    Add To Cart

                </button>

                <button

                    className={
                        wishlistStatus
                            ? "btn btn-danger btn-lg"
                            : "btn btn-outline-danger btn-lg"
                    }

                    onClick={handleWishlist}

                >

                    <FaHeart className="me-2" />

                    {
                        wishlistStatus
                            ? "Remove Wishlist"
                            : "Wishlist"
                    }

                </button>

            </div>

        </div>

    );

}

export default ProductInfo;