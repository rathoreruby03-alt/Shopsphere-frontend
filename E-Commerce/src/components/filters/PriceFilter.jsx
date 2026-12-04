import { useFilters } from "../../context/FilterContext";

function PriceFilter() {

    const {
        priceRange,
        setPriceRange
    } = useFilters();

    const handleChange = (event) => {

        setPriceRange(Number(event.target.value));

    };

    return (

        <div className="mb-4">

            <h5 className="mb-3">

                Price Range

            </h5>

            <input
                type="range"
                className="form-range"
                min="0"
                max="100000"
                step="500"
                value={priceRange}
                onChange={handleChange}
            />

            <div className="d-flex justify-content-between">

                <small>₹0</small>

                <strong>

                    Max: ₹{priceRange.toLocaleString("en-IN")}

                </strong>

            </div>

        </div>

    );

}

export default PriceFilter;