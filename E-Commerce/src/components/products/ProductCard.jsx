import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";


function ProductCard({ product }) {

    return (
        <div className="card h-100 shadow-sm border-0 product-card">

            {/* Product Image */}

            <img
                src={product.image}
                alt={product.name}
                className="card-img-top product-image"
            />

            <div className="card-body d-flex flex-column">

                {/* Category */}

                <small className="text-muted">
                    {product.category}
                </small>

                {/* Product Name */}

                <h5 className="fw-bold mt-2">
                    {product.name}
                </h5>

                {/* Description */}

                <p className="text-muted small">
                    {product.description}
                </p>

                {/* Price + Rating */}

                <div className="d-flex justify-content-between align-items-center mt-auto">

                    <h5 className="text-warning mb-0">
                        ₹{product.price}
                    </h5>

                    <span className="d-flex align-items-center gap-1">

                        <FaStar className="text-warning" />

                        {product.rating}

                    </span>

                </div>

                {/* Button */}

                <Link
                    to={`/products/${product.id}`}
                    className="btn btn-dark w-100 mt-3"
                >
                    View Details
                </Link>

            </div>

        </div>
    );
}

export default ProductCard;