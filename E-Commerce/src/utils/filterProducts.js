export function filterProducts(products, filters) {

    const {
        search,
        category,
        priceRange,
        rating,
        sortBy
    } = filters;

    let filteredProducts = [...products];

    // Search Filter
    if (search.trim() !== "") {

        filteredProducts = filteredProducts.filter((product) =>
            product.name
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }

    // Category Filter
    if (category !== "All") {

        filteredProducts = filteredProducts.filter(
            (product) => product.category === category
        );

    }

    // Price Filter
    filteredProducts = filteredProducts.filter(
        (product) => product.price <= priceRange
    );

    // Rating Filter
    if (rating > 0) {

        filteredProducts = filteredProducts.filter(
            (product) => product.rating >= rating
        );

    }

    // Sorting
    switch (sortBy) {

        case "price-low-high":

            filteredProducts.sort(
                (a, b) => a.price - b.price
            );

            break;

        case "price-high-low":

            filteredProducts.sort(
                (a, b) => b.price - a.price
            );

            break;

        case "name-a-z":

            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

            break;

        case "name-z-a":

            filteredProducts.sort((a, b) =>
                b.name.localeCompare(a.name)
            );

            break;

        case "newest":

            filteredProducts.sort(
                (a, b) => b.id - a.id
            );

            break;

        default:
            break;

    }

    return filteredProducts;

}