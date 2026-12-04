import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import API from "../api/api";

import ProductInfo from "../components/products/ProductInfo";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [quantity, setQuantity] = useState(1);


    // Get product from backend
    useEffect(() => {

        const fetchProduct = async () => {

            try {

                setLoading(true);

                const response = await API.get(
                    `/products/${id}`
                );

                console.log(
                    "Product from backend:",
                    response.data
                );

                setProduct(response.data);

            } catch (error) {

                console.error(
                    "Error fetching product:",
                    error
                );

                setError(
                    "Product not found"
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProduct();

    }, [id]);


    // Loading
    if (loading) {

        return (

            <div className="container py-5 text-center">

                <h2>
                    Loading product...
                </h2>

            </div>

        );

    }


    // Product not found
    if (error || !product) {

        return (

            <div className="container py-5 text-center">

                <h2>
                    Product Not Found
                </h2>

            </div>

        );

    }


    return (

        <section className="py-5">

            <div className="container">

                <div className="row align-items-center">

                    {/* Image */}

                    <div className="col-lg-6 mb-4">

                        <img
                            src={product.image}
                            alt={product.name}
                            className="img-fluid rounded shadow"
                            style={{
                                height: "500px",
                                width: "100%",
                                objectFit: "cover"
                            }}
                        />

                    </div>


                    {/* Information */}

                    <div className="col-lg-6">

                        <ProductInfo
                            product={product}
                            quantity={quantity}
                            setQuantity={setQuantity}
                        />

                    </div>

                </div>

            </div>

        </section>

    );

}

export default ProductDetails;