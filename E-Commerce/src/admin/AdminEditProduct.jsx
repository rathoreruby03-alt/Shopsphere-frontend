import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";

function AdminEditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: ""
    });

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        try {
            setLoading(true);

            const response = await API.get(`/products/${id}`);

            setProduct({
                name: response.data.name || "",
                description: response.data.description || "",
                price: response.data.price ?? "",
                image: response.data.image || "",
                category: response.data.category || "",
                stock: response.data.stock ?? ""
            });

        } catch (error) {
            console.error("Error loading product:", error);
            alert("Unable to load product.");
            navigate("/admin/products");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProduct((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !product.name ||
            !product.description ||
            !product.price ||
            !product.category ||
            product.stock === ""
        ) {
            alert("Please fill all required fields.");
            return;
        }

        try {
            setUpdating(true);

            const productData = {
                name: product.name,
                description: product.description,
                price: Number(product.price),
                image: product.image,
                category: product.category,
                stock: Number(product.stock)
            };

            await API.put(`/products/${id}`, productData);

            alert("Product updated successfully!");

            navigate("/admin/products");

        } catch (error) {
            console.error("Update product error:", error);

            alert(
                error.response?.data ||
                "Unable to update product."
            );
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div
                    className="spinner-border text-warning"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading product...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">

            <div className="mb-4">
                <h1 className="fw-bold">
                    Edit Product
                </h1>

                <p className="text-muted">
                    Update product information.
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
                                    min="0"
                                    placeholder="Enter price"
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
                                    min="0"
                                    placeholder="Enter stock"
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

                        </div>

                        {/* Buttons */}
                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-warning"
                                disabled={updating}
                            >
                                {updating
                                    ? "Updating..."
                                    : "Update Product"}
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

export default AdminEditProduct;