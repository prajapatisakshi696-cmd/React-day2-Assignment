import React, { useState } from "react";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 599 },
  { id: 3, name: "Headphones", price: 199 },
];

export default function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQty = (id, change) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + change) }
          : item
      )
    );
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Simple Shopping Cart</h1>

      <ProductList products={products} addToCart={addToCart} />

      <h2>Cart Items</h2>
      {cart.length === 0 && <p>No items in cart.</p>}

      {cart.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
        />
      ))}

      <CartSummary cart={cart} />
    </div>
  );
}