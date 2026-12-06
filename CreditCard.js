import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreditCard({ cart, clearCart }) {
    const [cardNumber, setCardNumber] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');
    const navigate = useNavigate();

const formatCardNumber = (value) => {
    
return value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
};

const handleCardNumberChange = (e) => {
    const formattedValue = formatCardNumber(e.target.value);
    setCardNumber(formattedValue);
};
    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically handle the payment processing logic
        // For this example, we'll just clear the cart and navigate to the checkout page
        clearCart();
        navigate('/checkout');
    };

    return (
        <div className="credit-card-container">
            <h2>Enter Your Credit Card Information</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="cardNumber">Card Number:</label>
                    <input
                        type="text"
                        id="cardNumber"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="1234 5678 9012 3456"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="expiryDate">Expiry Date:</label>
                    <input
                        type="text"
                        id="expiryDate"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        placeholder="MM/YY"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="cvv">CVV:</label>
                    <input
                        type="text"
                        id="cvv"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        placeholder="123"
                        required
                    />
                </div>
                <button type="submit">Submit Payment</button>
            </form>
        </div>
    );
}

export default CreditCard;  
