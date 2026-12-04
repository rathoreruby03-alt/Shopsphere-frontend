import { FaSearch, FaTimes } from "react-icons/fa";

import { useFilters } from "../../context/FilterContext";

function SearchBar() {

    const {
        search,
        setSearch
    } = useFilters();

    const handleChange = (event) => {

        setSearch(event.target.value);

    };

    const clearSearch = () => {

        setSearch("");

    };

    return (

        <div className="input-group mb-4">

            <span className="input-group-text">

                <FaSearch />

            </span>

            <input
                type="text"
                className="form-control"
                placeholder="Search products..."
                value={search}
                onChange={handleChange}
            />

            {search && (

                <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={clearSearch}
                >

                    <FaTimes />

                </button>

            )}

        </div>

    );

}

export default SearchBar;