import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import RatingFilter from "./RatingFilter";
import SortProducts from "./SortProducts";

import { useFilters } from "../../context/FilterContext";

function FilterSidebar({ products }) {

    const { clearFilters } = useFilters();

    return (

        <div className="card shadow-sm">

            <div className="card-header bg-dark text-white">

                <h5 className="mb-0">

                    Filters

                </h5>

            </div>

            <div className="card-body">

                <SearchBar />

                <hr />

                <CategoryFilter
                    products={products}
                />

                <hr />

                <PriceFilter />

                <hr />

                <RatingFilter />

                <hr />

                <SortProducts />

                <button
                    className="btn btn-danger w-100 mt-3"
                    onClick={clearFilters}
                >

                    Clear All Filters

                </button>

            </div>

        </div>

    );

}

export default FilterSidebar;