import React from 'react';
import CartItem from './CartItem';

function Cart({ cart, increaseQuantity, decreaseQuantity, removeFromCart }) {
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-container">
            <h2>Your Shopping Cart</h2>

            {cart.length === 0 ? (
                <h2>Your cart is empty</h2>
            ) : (
                <>
                    {cart.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                            increaseQuantity={increaseQuantity}
                            decreaseQuantity={decreaseQuantity}
                            removeFromCart={removeFromCart}
                        />
                    ))}
                    <h3>Total: ${totalPrice.toFixed(2)}</h3>
                </>
            )}
        </div>
    );
}

export default Cart;
