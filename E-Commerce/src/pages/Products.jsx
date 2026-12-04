import { useEffect, useMemo, useState } from "react";

import ProductCard from "../components/products/ProductCard";
import FilterSidebar from "../components/filters/FilterSidebar";

import { useFilters } from "../context/FilterContext";

import { filterProducts } from "../utils/filterProducts";

import API from "../api/api";

function Products() {

    const {
        search,
        category,
        priceRange,
        rating,
        sortBy
    } = useFilters();

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // Get products from Spring Boot
    useEffect(() => {

        const fetchProducts = async () => {

            try {

                setLoading(true);

                const response = await API.get("/products");

                console.log(
                    "Products from backend:",
                    response.data
                );

                setProducts(response.data);

            } catch (error) {

                console.error(
                    "Error fetching products:",
                    error
                );

                setError(
                    "Unable to load products."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProducts();

    }, []);


    // Filter products
    const filteredProducts = useMemo(() => {

        return filterProducts(products, {

            search,

            category,

            priceRange,

            rating,

            sortBy

        });

    }, [
        products,
        search,
        category,
        priceRange,
        rating,
        sortBy
    ]);


    // Loading
    if (loading) {

        return (

            <div className="container py-5 text-center">

                <h3>
                    Loading products...
                </h3>

            </div>

        );

    }


    // Error
    if (error) {

        return (

            <div className="container py-5 text-center">

                <h3 className="text-danger">
                    {error}
                </h3>

                <p>
                    Please make sure the Spring Boot
                    backend is running.
                </p>

            </div>

        );

    }


    return (

        <div className="container py-4">

            <div className="row">

                {/* Sidebar */}

                <div className="col-lg-3 mb-4">

                    <FilterSidebar
                        products={products}
                    />

                </div>


                {/* Products */}

                <div className="col-lg-9">

                    <div className="d-flex justify-content-between align-items-center mb-4">

                        <h2>
                            Products
                        </h2>

                        <span className="badge bg-dark">

                            {filteredProducts.length} Products

                        </span>

                    </div>


                    {filteredProducts.length === 0 ? (

                        <div className="text-center py-5">

                            <h3>
                                No Products Found
                            </h3>

                            <p className="text-muted">

                                Try changing your search
                                or filters.

                            </p>

                        </div>

                    ) : (

                        <div className="row">

                            {filteredProducts.map(
                                (product) => (

                                    <div
                                        className="col-md-6 col-lg-4 mb-4"
                                        key={product.id}
                                    >

                                        <ProductCard
                                            product={product}
                                        />

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}

export default Products;