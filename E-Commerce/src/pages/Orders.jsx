import { Link } from "react-router-dom";

import { useOrders } from "../context/OrderContext";

import OrderCard from "../components/orders/OrderCard";


function Orders() {

    const {
        orders,
        loading
    } = useOrders();


    if (loading) {

        return (

            <div className="container py-5 text-center">

                <div
                    className="spinner-border text-warning"
                    role="status"
                ></div>

                <p className="mt-3">
                    Loading orders...
                </p>

            </div>

        );
    }


    return (

        <div className="container py-5">

            <h2 className="text-center fw-bold mb-5">
                My Orders
            </h2>


            {orders.length === 0 ? (

                <div className="text-center py-5">

                    <h4>
                        No Orders Found
                    </h4>

                    <p className="text-muted">

                        You haven't placed any
                        orders yet.

                    </p>


                    <Link
                        to="/products"
                        className="btn btn-warning"
                    >

                        Continue Shopping

                    </Link>

                </div>

            ) : (

                <div>

                    {orders.map((order) => (

                        <OrderCard
                            key={order.id}
                            order={order}
                        />

                    ))}

                </div>

            )}

        </div>

    );
}

export default Orders;