import React from 'react';
import { Link } from 'react-router-dom';

function CheckOut() {
    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            <p>Thank you for your purchase! Your order has been placed successfully.</p>
            <Link to="/">Back to Home</Link>
        </div>
    );
}

export default CheckOut;
