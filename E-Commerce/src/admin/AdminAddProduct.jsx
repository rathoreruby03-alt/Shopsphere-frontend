import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function AdminAddProduct() {
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProduct({
            ...product,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !product.name ||
            !product.description ||
            !product.price ||
            !product.category ||
            !product.stock
        ) {
            alert("Please fill all required fields.");
            return;
        }

        try {
            setLoading(true);

            const productData = {
                name: product.name,
                description: product.description,
                price: Number(product.price),
                image: product.image,
                category: product.category,
                stock: Number(product.stock)
            };

            await API.post("/products", productData);

            alert("Product added successfully!");

            navigate("/admin/products");

        } catch (error) {
            console.error("Add product error:", error);

            alert(
                error.response?.data ||
                "Unable to add product."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="mb-4">
                <h1 className="fw-bold">
                    Add Product
                </h1>

                <p className="text-muted">
                    Add a new product to ShopSphere.
                </p>
            </div>

            <div className="card shadow-sm">

                <div className="card-body p-4">

                    <form onSubmit={handleSubmit}>

                        {/* Product Name */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Product Name *
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={product.name}
                                onChange={handleChange}
                                placeholder="Enter product name"
                            />
                        </div>

                        {/* Description */}
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Description *
                            </label>

                            <textarea
                                name="description"
                                className="form-control"
                                rows="4"
                                value={product.description}
                                onChange={handleChange}
                                placeholder="Enter product description"
                            />
                        </div>

                        <div className="row">

                            {/* Price */}
                            <div className="col-md-6 mb-3">

                                <label className="form-label fw-semibold">
                                    Price *
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    className="form-control"
                                    value={product.price}
                                    onChange={handleChange}
                                    placeholder="Enter price"
                                    min="0"
                                />

                            </div>

                            {/* Stock */}
                            <div className="col-md-6 mb-3">

                                <label className="form-label fw-semibold">
                                    Stock *
                                </label>

                                <input
                                    type="number"
                                    name="stock"
                                    className="form-control"
                                    value={product.stock}
                                    onChange={handleChange}
                                    placeholder="Enter stock"
                                    min="0"
                                />

                            </div>

                        </div>

                        {/* Category */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Category *
                            </label>

                            <input
                                type="text"
                                name="category"
                                className="form-control"
                                value={product.category}
                                onChange={handleChange}
                                placeholder="Example: Electronics"
                            />

                        </div>

                        {/* Image */}
                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Image URL
                            </label>

                            <input
                                type="text"
                                name="image"
                                className="form-control"
                                value={product.image}
                                onChange={handleChange}
                                placeholder="Enter image URL"
                            />

                            <small className="text-muted">
                                Enter the URL/path of the product image.
                            </small>

                        </div>

                        {/* Buttons */}
                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-warning"
                                disabled={loading}
                            >
                                {loading
                                    ? "Adding..."
                                    : "Add Product"}
                            </button>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() =>
                                    navigate("/admin/products")
                                }
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default AdminAddProduct;