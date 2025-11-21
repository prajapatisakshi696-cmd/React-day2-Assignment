export default function CartItem({ item, removeFromCart, updateQty }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <strong>{item.name}</strong> - ${item.price} × {item.qty}

      <button onClick={() => updateQty(item.id, +1)} style={{ marginLeft: 10 }}>
        +
      </button>

      <button onClick={() => updateQty(item.id, -1)} style={{ marginLeft: 5 }}>
        -
      </button>

      <button
        onClick={() => removeFromCart(item.id)}
        style={{ marginLeft: 10, color: "red" }}
      >
        Remove
      </button>
    </div>
  );
}