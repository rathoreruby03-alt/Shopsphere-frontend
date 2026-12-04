import { FaStar } from "react-icons/fa";

import { useFilters } from "../../context/FilterContext";

function RatingFilter() {

    const {
        rating,
        setRating
    } = useFilters();

    const ratings = [4, 3, 2, 1];

    return (

        <div className="mb-4">

            <h5 className="mb-3">

                Customer Rating

            </h5>

            <div className="d-grid gap-2">

                <button
                    className={`btn ${rating === 0
                            ? "btn-dark"
                            : "btn-outline-dark"
                        }`}
                    onClick={() => setRating(0)}
                >

                    All Ratings

                </button>

                {ratings.map((value) => (

                    <button
                        key={value}
                        className={`btn ${rating === value
                                ? "btn-warning"
                                : "btn-outline-warning"
                            }`}
                        onClick={() => setRating(value)}
                    >

                        {[...Array(value)].map((_, index) => (

                            <FaStar
                                key={index}
                                className="me-1"
                            />

                        ))}

                        &nbsp; & Up

                    </button>

                ))}

            </div>

        </div>

    );

}

export default RatingFilter;