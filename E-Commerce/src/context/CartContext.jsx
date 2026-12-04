import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import API from "../api/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {

    const { user, isAuthenticated } = useAuth();

    const [cartItems, setCartItems] = useState([]);

    const [loading, setLoading] = useState(false);


    // =========================
    // LOAD CART
    // =========================

    const loadCart = async () => {

        if (!isAuthenticated || !user?.id) {

            setCartItems([]);

            return;
        }

        const token =
            localStorage.getItem("token");

        if (!token) {

            setCartItems([]);

            return;
        }

        try {

            setLoading(true);

            const response = await API.get(
                `/cart/user/${user.id}`
            );

            const formattedCart =
                response.data.map((cart) => ({

                    ...cart.product,

                    quantity: cart.quantity,

                    cartId: cart.id

                }));

            setCartItems(formattedCart);

        } catch (error) {

            console.error(
                "Error loading cart:",
                error
            );

            setCartItems([]);

        } finally {

            setLoading(false);
        }
    };


    // =========================
    // LOAD CART AFTER LOGIN
    // =========================

    useEffect(() => {

        loadCart();

    }, [user, isAuthenticated]);


    // =========================
    // ADD TO CART
    // =========================

    const addToCart = async (
        product,
        quantity = 1
    ) => {

        if (!isAuthenticated || !user?.id) {

            alert("Please login first.");

            return false;
        }

        try {

            const response = await API.post(
                "/cart",
                null,
                {
                    params: {

                        userId: user.id,

                        productId: product.id,

                        quantity: quantity

                    }
                }
            );

            console.log(
                "Added to cart:",
                response.data
            );

            await loadCart();

            return true;

        } catch (error) {

            console.error(
                "Add to cart error:",
                error
            );

            alert(
                error.response?.data ||
                "Unable to add product to cart."
            );

            return false;
        }
    };


    // =========================
    // REMOVE FROM CART
    // =========================

    const removeFromCart = async (id) => {

        const item = cartItems.find(
            (item) => item.id === id
        );

        if (!item) {
            return;
        }

        try {

            await API.delete(
                `/cart/${item.cartId}`
            );

            await loadCart();

        } catch (error) {

            console.error(
                "Remove from cart error:",
                error
            );

            alert(
                "Unable to remove product."
            );
        }
    };


    // =========================
    // INCREASE QUANTITY
    // =========================

    const increaseQuantity = async (id) => {

        const item = cartItems.find(
            (item) => item.id === id
        );

        if (!item) {
            return;
        }

        try {

            await API.put(
                `/cart/${item.cartId}`,
                null,
                {
                    params: {

                        quantity:
                            item.quantity + 1

                    }
                }
            );

            await loadCart();

        } catch (error) {

            console.error(
                "Increase quantity error:",
                error
            );

            alert(
                error.response?.data ||
                "Unable to increase quantity."
            );
        }
    };


    // =========================
    // DECREASE QUANTITY
    // =========================

    const decreaseQuantity = async (id) => {

        const item = cartItems.find(
            (item) => item.id === id
        );

        if (!item || item.quantity <= 1) {
            return;
        }

        try {

            await API.put(
                `/cart/${item.cartId}`,
                null,
                {
                    params: {

                        quantity:
                            item.quantity - 1

                    }
                }
            );

            await loadCart();

        } catch (error) {

            console.error(
                "Decrease quantity error:",
                error
            );

            alert(
                error.response?.data ||
                "Unable to decrease quantity."
            );
        }
    };


    // =========================
    // CLEAR CART
    // =========================

    const clearCart = () => {

        setCartItems([]);

    };


    // =========================
    // CART COUNT
    // =========================

    const cartCount = cartItems.reduce(

        (total, item) =>
            total + item.quantity,

        0

    );


    // =========================
    // CART TOTAL
    // =========================

    const cartTotal = cartItems.reduce(

        (total, item) =>
            total +
            item.price * item.quantity,

        0

    );


    return (

        <CartContext.Provider
            value={{

                cartItems,

                addToCart,

                removeFromCart,

                increaseQuantity,

                decreaseQuantity,

                clearCart,

                cartCount,

                cartTotal,

                loading,

                loadCart

            }}
        >

            {children}

        </CartContext.Provider>

    );
}


export function useCart() {

    return useContext(CartContext);

}