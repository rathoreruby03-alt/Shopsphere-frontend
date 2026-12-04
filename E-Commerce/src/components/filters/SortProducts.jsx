import { useFilters } from "../../context/FilterContext";

function SortProducts() {

    const {
        sortBy,
        setSortBy
    } = useFilters();

    return (

        <div className="mb-4">

            <h5 className="mb-3">

                Sort By

            </h5>

            <select
                className="form-select"
                value={sortBy}
                onChange={(event) =>
                    setSortBy(event.target.value)
                }
            >

                <option value="">

                    Default

                </option>

                <option value="price-low-high">

                    Price: Low to High

                </option>

                <option value="price-high-low">

                    Price: High to Low

                </option>

                <option value="name-a-z">

                    Name: A to Z

                </option>

                <option value="name-z-a">

                    Name: Z to A

                </option>

                <option value="newest">

                    Newest First

                </option>

            </select>

        </div>

    );

}

export default SortProducts;