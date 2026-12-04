import { useState } from "react";

function QuantitySelector({ quantity, setQuantity }) {

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    const decreaseQuantity = () => {

        if (quantity > 1) {
            setQuantity(quantity - 1);
        }

    };

    return (

        <div className="d-flex align-items-center gap-3">

            <button
                className="btn btn-outline-dark"
                onClick={decreaseQuantity}
            >
                -
            </button>

            <span className="fw-bold fs-5">
                {quantity}
            </span>

            <button
                className="btn btn-outline-dark"
                onClick={increaseQuantity}
            >
                +
            </button>

        </div>

    );
}

export default QuantitySelector;