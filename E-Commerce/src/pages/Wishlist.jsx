import { Link } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";

import WishlistItem from "../components/wishlist/WishlistItem";


function Wishlist() {

    const { wishlistItems } = useWishlist();


    return (

        <section className="py-5">

            <div className="container">

                <h1 className="fw-bold text-center mb-5">
                    My Wishlist
                </h1>


                {wishlistItems.length === 0 ? (

                    <div className="text-center py-5">

                        <h3>Your wishlist is empty</h3>

                        <p className="text-muted">
                            Save your favorite products here.
                        </p>

                        <Link
                            to="/products"
                            className="btn btn-warning"
                        >
                            Browse Products
                        </Link>

                    </div>

                ) : (

                    <div className="row">

                        <div className="col-lg-12">

                            {wishlistItems.map((item) => (

                                <WishlistItem
                                    key={item.id}
                                    item={item}
                                />

                            ))}

                        </div>

                    </div>

                )}

            </div>

        </section>

    );

}

export default Wishlist;