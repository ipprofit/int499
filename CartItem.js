import React from 'react';

function CartItem({ item, increaseQuantity, decreaseQuantity, removeFromCart }) {
    return (
        <div className="cart-item">
            <Image src={item.image} alt={item.name} width={100} height={100} />

            <div className="cart-item-details">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>
                <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
        </div>
    );
}

export default CartItem;
