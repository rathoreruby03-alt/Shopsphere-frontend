import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import {
    FaShoppingCart,
    FaHeart,
    FaUser,
    FaSearch,
    FaBars,
} from "react-icons/fa";

import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();
    const [showAccount, setShowAccount] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const { user, isAuthenticated, logout } = useAuth();

    // Check the role returned by the backend.
    const isAdmin = user?.role?.toUpperCase() === "ADMIN";

    return (
        <>
            {!isAdmin && (
                <div className="announcement-bar">
                    <span>✳ A LITTLE SOMETHING EXTRA</span>
                    <span>Free shipping on orders over ₹999</span>
                    <Link to="/products">Shop the edit ↗</Link>
                </div>
            )}

            <nav className="shop-navbar">
                <div className="shop-nav-inner">
                    <Link to="/" className="shop-brand">
                        <span className="brand-symbol">s.</span>
                        <span>
                            shop<span>sphere</span>
                            <small>GOOD FINDS, EVERY DAY</small>
                        </span>
                    </Link>

                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle navigation"
                    >
                        <FaBars />
                    </button>

                    <div className={`shop-nav-links ${mobileOpen ? "is-open" : ""}`}>
                        <NavLink to="/" end onClick={() => setMobileOpen(false)}>
                            Home
                        </NavLink>

                        {isAdmin ? (
                            <NavLink to="/admin" onClick={() => setMobileOpen(false)}>
                                Admin
                            </NavLink>
                        ) : (
                            <>
                                <NavLink to="/products" onClick={() => setMobileOpen(false)}>
                                    Shop
                                </NavLink>
                                <NavLink to="/products" onClick={() => setMobileOpen(false)}>
                                    Collections
                                </NavLink>
                                <a href="/#featured" onClick={() => setMobileOpen(false)}>
                                    Our picks
                                </a>
                            </>
                        )}
                    </div>

                    <div className="shop-nav-actions">
                        {!isAdmin && (
                            <>
                                <Link
                                    to="/products"
                                    className="nav-search"
                                    aria-label="Search products"
                                >
                                    <FaSearch />
                                </Link>

                                <Link
                                    to="/wishlist"
                                    className="nav-icon-link"
                                    aria-label="Wishlist"
                                >
                                    <FaHeart />
                                    {wishlistCount > 0 && (
                                        <span className="nav-count">{wishlistCount}</span>
                                    )}
                                </Link>

                                <Link
                                    to="/cart"
                                    className="nav-icon-link"
                                    aria-label="Cart"
                                >
                                    <FaShoppingCart />
                                    {cartCount > 0 && (
                                        <span className="nav-count">{cartCount}</span>
                                    )}
                                </Link>
                            </>
                        )}

                        <div className="account-wrap">
                            <button
                                className="nav-icon-link account-button"
                                onClick={() => setShowAccount(!showAccount)}
                                aria-label="Account"
                            >
                                <FaUser />
                            </button>

                            {showAccount && (
                                <div className="account-menu">
                                    {isAuthenticated ? (
                                        <>
                                            <span className="account-greeting">
                                                Hi, {user?.name || "there"}
                                            </span>

                                            {isAdmin ? (
                                                <Link
                                                    to="/admin"
                                                    onClick={() => setShowAccount(false)}
                                                >
                                                    Admin Dashboard
                                                </Link>
                                            ) : (
                                                <>
                                                    <Link
                                                        to="/profile"
                                                        onClick={() => setShowAccount(false)}
                                                    >
                                                        My profile
                                                    </Link>
                                                    <Link
                                                        to="/orders"
                                                        onClick={() => setShowAccount(false)}
                                                    >
                                                        My orders
                                                    </Link>
                                                </>
                                            )}

                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setShowAccount(false);
                                                }}
                                            >
                                                Logout
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Link
                                                to="/login"
                                                onClick={() => setShowAccount(false)}
                                            >
                                                Login
                                            </Link>
                                            <Link
                                                to="/register"
                                                onClick={() => setShowAccount(false)}
                                            >
                                                Create account
                                            </Link>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
