import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import API from "../api/api";
import { useAuth } from "./AuthContext";

const OrderContext = createContext();


export function OrderProvider({ children }) {

    const { user, isAuthenticated } = useAuth();

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(false);


    // =========================
    // LOAD ORDERS FROM BACKEND
    // =========================

    const loadOrders = async () => {

        if (!isAuthenticated || !user?.id) {

            setOrders([]);

            return;
        }

        const token =
            localStorage.getItem("token");

        if (!token) {

            setOrders([]);

            return;
        }


        try {

            setLoading(true);


            const response = await API.get(
                `/orders/user/${user.id}`
            );


            console.log(
                "Orders from backend:",
                response.data
            );


            setOrders(response.data || []);


        } catch (error) {

            console.error(
                "Error loading orders:",
                error
            );

            setOrders([]);

        } finally {

            setLoading(false);

        }

    };


    // =========================
    // LOAD ORDERS AFTER LOGIN
    // =========================

    useEffect(() => {

        loadOrders();

    }, [user, isAuthenticated]);


    // =========================
    // CREATE ORDER / CHECKOUT
    // =========================

    const createOrder = async () => {

        if (!isAuthenticated || !user?.id) {

            alert("Please login first.");

            return null;
        }


        try {

            const response = await API.post(
                `/orders/checkout/${user.id}`
            );


            console.log(
                "Order created:",
                response.data
            );


            // Reload orders from backend

            await loadOrders();


            return response.data;


        } catch (error) {

            console.error(
                "Checkout error:",
                error
            );


            alert(
                error.response?.data ||
                "Unable to create order."
            );


            return null;
        }

    };


    // =========================
    // GET SINGLE ORDER
    // =========================

    const getOrder = (id) => {

        return orders.find(
            (order) =>
                Number(order.id) === Number(id)
        );

    };

    // =========================
    // CANCEL ORDER - CUSTOMER
    // =========================

    const cancelOrder = async (id) => {

        if (!isAuthenticated || !user?.id) {

            alert("Please login first.");

            return null;
        }


        try {

            console.log(
                "Cancel order:",
                id
            );


            const response = await API.put(
                `/orders/user/${user.id}/${id}/cancel`
            );


            console.log(
                "Order cancelled:",
                response.data
            );


            // Reload orders from backend
            await loadOrders();


            alert(
                "Order cancelled successfully."
            );


            return response.data;


        } catch (error) {

            console.error(
                "Cancel order error:",
                error
            );


            alert(
                error.response?.data ||
                "Unable to cancel order."
            );


            return null;
        }
    };

    // =========================
    // UPDATE ORDER STATUS
    // =========================

    const updateOrderStatus = async (
        id,
        status
    ) => {

        console.log(
            "Update order:",
            id,
            status
        );

        // Your current backend does not
        // have an update-status endpoint yet.

        alert(
            "Order status update is not available yet."
        );

    };


    return (

        <OrderContext.Provider
            value={{

                orders,

                loading,

                loadOrders,

                createOrder,

                getOrder,

                cancelOrder,

                updateOrderStatus

            }}
        >

            {children}

        </OrderContext.Provider>

    );

}


export function useOrders() {

    return useContext(OrderContext);

}