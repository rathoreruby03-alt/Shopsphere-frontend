import { useMemo } from "react";

import { useFilters } from "../../context/FilterContext";

function CategoryFilter({ products }) {

    const {
        category,
        setCategory
    } = useFilters();

    const categories = useMemo(() => {

        const uniqueCategories = [
            "All",
            ...new Set(
                products.map((product) => product.category)
            )
        ];

        return uniqueCategories;

    }, [products]);

    return (

        <div className="mb-4">

            <h5 className="mb-3">

                Categories

            </h5>

            <div className="list-group">

                {categories.map((item) => (

                    <button
                        key={item}
                        type="button"
                        className={`list-group-item list-group-item-action ${category === item ? "active" : ""
                            }`}
                        onClick={() => setCategory(item)}
                    >

                        {item}

                    </button>

                ))}

            </div>

        </div>

    );

}

export default CategoryFilter;