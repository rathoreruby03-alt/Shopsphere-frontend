import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";
import { WishlistProvider } from "./context/WishlistContext";
import { FilterProvider } from "./context/FilterContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/global.css";
import "./assets/css/home.css";
import "./assets/css/product.css";
import "./assets/css/productDetails.css";

ReactDOM.createRoot(document.getElementById("root")).render(

    <React.StrictMode>

        <BrowserRouter>

            <AuthProvider>

                <CartProvider>

                    <WishlistProvider>

                        <OrderProvider>

                            <FilterProvider>

                                <App />

                            </FilterProvider>

                        </OrderProvider>

                    </WishlistProvider>

                </CartProvider>

            </AuthProvider>

        </BrowserRouter>

    </React.StrictMode>

);