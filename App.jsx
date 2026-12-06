import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";

import Navbar from "./components/Navbar";
import Subscription from "./components/Subscription";
import About from "./components/About";
import Cart from "./components/Cart";

function App() {
    const [cart, setCartItems] = useState([]);
    const [warning, setWarning] = useState("");

    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
       const savedCart = localStorage.getItem("cart");
       if (savedCart) {
           setCartItems(JSON.parse(savedCart));
       }
    }, [cart]);

    const addToCart = (product) => {
        const isSubscription = product.id <=4;

        if (isSubscription) {
            const subscriptionExists = cart.some(
                (item) => item.id <= 4
            );

            if (subscriptionExists) {
                setWarning("You can only add one subscription to the cart.");

                setTimeout(() => {
                    setWarning("");
                }, 3000);
                return;
            }
        }    
        const existingItem = cart.find((item) => item.id === product.id);
        if (existingItem) {
            setCart (
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const increaseQuanity = (id) => {
        setCart(
            cart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const decreaseQuantity = (id) => {
        setCart(
            cart.map((item) =>
                item.id === id && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    return (
        <Router>
            <div className="App">
                <Navbar cartItemCount={cart.length} />
                {warning && <div className="warning">{warning}</div>}
                <Routes>
                    <Route
                        path="/"
                        element={<Subscription addToCart={addToCart} />}
                    />
                    <Route path="/about" element={<About />} />
                    <Route
                        path="/cart"
                        element={
                            <Cart
                                cartItems={cart}
                                increaseQuantity={increaseQuanity}
                                decreaseQuantity={decreaseQuantity}
                                removeItem={removeItem}
                            />
                        }
                    />
                </Routes>
            </div>
        </Router>
    );
}
 
export default App;
