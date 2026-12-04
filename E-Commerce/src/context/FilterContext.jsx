import {
    createContext,
    useContext,
    useState,
} from "react";

const FilterContext = createContext();

export function FilterProvider({ children }) {

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const [priceRange, setPriceRange] = useState(100000);

    const [rating, setRating] = useState(0);

    const [sortBy, setSortBy] = useState("");

    const clearFilters = () => {

        setSearch("");

        setCategory("All");

        setPriceRange(100000);

        setRating(0);

        setSortBy("");

    };

    return (

        <FilterContext.Provider
            value={{
                search,
                setSearch,

                category,
                setCategory,

                priceRange,
                setPriceRange,

                rating,
                setRating,

                sortBy,
                setSortBy,

                clearFilters,
            }}
        >

            {children}

        </FilterContext.Provider>

    );

}

export function useFilters() {

    return useContext(FilterContext);

}