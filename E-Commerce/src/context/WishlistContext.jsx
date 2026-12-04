import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";


const WishlistContext = createContext();

export function WishlistProvider({ children }) {

    const [wishlistItems, setWishlistItems] = useState(() => {


        const savedWishlist =
            localStorage.getItem("wishlist");

        return savedWishlist
            ? JSON.parse(savedWishlist)
            : [];

    });

    // Save wishlist whenever it changes

    useEffect(() => {

        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlistItems)
        );

    }, [wishlistItems]);

    // Add product

    const addToWishlist = (product) => {

        setWishlistItems((previousWishlist) => {

            const exists =
                previousWishlist.some(
                    (item) => item.id === product.id
                );

            if (exists) {

                return previousWishlist;

            }

            return [

                ...previousWishlist,

                product

            ];

        });

    };

    // Remove product

    const removeFromWishlist = (id) => {

        setWishlistItems((previousWishlist) =>

            previousWishlist.filter(
                (item) => item.id !== id
            )

        );

    };

    // Check product

    const isInWishlist = (id) => {


        return wishlistItems.some(

            (item) => item.id === id

        );

    };

    // Wishlist count

    const wishlistCount =
        wishlistItems.length;

    return (

        <WishlistContext.Provider

            value={{

                wishlistItems,

                addToWishlist,

                removeFromWishlist,

                isInWishlist,

                wishlistCount

            }}

        >

            {children}

        </WishlistContext.Provider>

    );

}

export function useWishlist() {


    return useContext(WishlistContext);


}