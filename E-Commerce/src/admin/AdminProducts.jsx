import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/api";

function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadProducts = async () => {
        try {
            setLoading(true);

            const response = await API.get("/products");

            console.log("Admin products:", response.data);

            setProducts(response.data || []);
        } catch (error) {
            console.error("Error loading products:", error);
            alert("Unable to load products.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await API.delete(`/products/${id}`);

            alert("Product deleted successfully.");

            loadProducts();
        } catch (error) {
            console.error("Delete product error:", error);

            alert(
                error.response?.data ||
                "Unable to delete product."
            );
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
                    Loading products...
                </p>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h1 className="fw-bold">
                        Product Management
                    </h1>

                    <p className="text-muted mb-0">
                        Add, edit and manage ShopSphere products.
                    </p>
                </div>

                <Link
                    to="/admin/products/add"
                    className="btn btn-warning"
                >
                    + Add Product
                </Link>

            </div>

            {/* Products */}
            {products.length === 0 ? (

                <div className="text-center py-5">
                    <h4>No products found</h4>

                    <p className="text-muted">
                        Add your first product.
                    </p>

                    <Link
                        to="/admin/products/add"
                        className="btn btn-warning"
                    >
                        Add Product
                    </Link>
                </div>

            ) : (

                <div className="table-responsive">

                    <table className="table table-bordered table-hover align-middle">

                        <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {products.map((product) => (

                                <tr key={product.id}>

                                    <td>
                                        {product.id}
                                    </td>

                                    <td>
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                style={{
                                                    width: "70px",
                                                    height: "70px",
                                                    objectFit: "cover"
                                                }}
                                            />
                                        ) : (
                                            <span className="text-muted">
                                                No image
                                            </span>
                                        )}
                                    </td>

                                    <td>
                                        <strong>
                                            {product.name}
                                        </strong>
                                    </td>

                                    <td>
                                        {product.category}
                                    </td>

                                    <td>
                                        ₹{product.price}
                                    </td>

                                    <td>
                                        {product.stock}
                                    </td>

                                    <td>

                                        <div className="d-flex gap-2">

                                            <Link
                                                to={`/admin/products/edit/${product.id}`}
                                                className="btn btn-sm btn-primary"
                                            >
                                                Edit
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    handleDelete(product.id)
                                                }
                                                className="btn btn-sm btn-danger"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default AdminProducts;