import { useMemo, useState } from "react";
import { pizzaCart } from "./pizzas";
import "./Cart.css";

const clp = (n) => n.toLocaleString("es-CL");

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const inc = (id) =>
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, count: p.count + 1 } : p))
    );

  const dec = (id) =>
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, count: Math.max(0, p.count - 1) } : p))
        .filter((p) => p.count > 0)
    );

  const total = useMemo(
    () => cart.reduce((acc, p) => acc + p.price * p.count, 0),
    [cart]
  );

  return (
    <div className="container mt-4 cart-page">
      <h5 className="mb-3 fw-semibold">Detalles del pedido:</h5>

      {cart.map((item) => (
        <div key={item.id} className="cart-row">
          <img
            src={item.img}
            alt={item.name}
            className="cart-thumb"
            width={56}
            height={56}
          />

          <div className="cart-name text-capitalize">{item.name}</div>

          <div className="cart-price">${clp(item.price)}</div>

          <div className="cart-qty">
            <button
              className="qty-btn qty-btn--minus"
              onClick={() => dec(item.id)}
              aria-label="Disminuir"
            >
              −
            </button>

            <span className="qty-box">{item.count}</span>

            <button
              className="qty-btn qty-btn--plus"
              onClick={() => inc(item.id)}
              aria-label="Aumentar"
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3 className="mt-4 fw-bold">Total: ${clp(total)}</h3>

      <button className="btn btn-dark mt-3 px-4">Pagar</button>

      {/* --- Estilos (puedes moverlos a Cart.css) --- */}
      
    </div>
  );
};

export default Cart;
