import { useState } from "react";
import styles from "./UserPanel.module.css";

export default function UserPanel({ setIsLoggedIn }) {
  const [balance, setBalance] = useState(1000);
  const [coins] = useState([
    { id: 1, name: "Bitcoin", price: 65000 },
    { id: 2, name: "Ethereum", price: 3200 },
    { id: 3, name: "Cardano", price: 0.45 },
  ]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (coin) => {
    setCart(prev => [...prev, coin]);
    setOrders(prev => [...prev, coin]);
  };

  const checkout = () => {
    const total = cart.reduce((sum, c) => sum + c.price, 0);
    if (balance >= total) {
      setBalance(balance - total);
      setCart([]);
    }
  };

  return (
    <div className={styles.panel}>
      <h1>User Panel</h1>
      <p className={styles.balance}>Balance: ${balance.toFixed(2)}</p>

      <div className={styles.market}>
        {coins.map(coin => (
          <div key={coin.id} className={styles.coin}>
            <h3>{coin.name}</h3>
            <p>Price: ${coin.price}</p>
            <button className={styles.addBtn} onClick={() => addToCart(coin)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className={styles.cart}>
        <h2>Cart</h2>
        {cart.length === 0 && <p>No coins in cart</p>}
        {cart.map((c, i) => <div key={i}>{c.name} - ${c.price}</div>)}
        {cart.length > 0 && (
          <div>
            <p>Total: ${cart.reduce((sum, c) => sum + c.price, 0).toFixed(2)}</p>
            <button className={styles.checkoutBtn} onClick={checkout}>Checkout</button>
          </div>
        )}
      </div>

      <div className={styles.orders}>
        <h2>Orders</h2>
        {orders.length === 0 && <p>No orders yet</p>}
        {orders.map((o, i) => <div key={i}>{o.name} - ${o.price}</div>)}
        {orders.length > 0 && (
          <p className={styles.totalOrders}>
            Total Orders: ${orders.reduce((sum, c) => sum + c.price, 0).toFixed(2)}
          </p>
        )}
      </div>

      <button className={styles.backBtn} onClick={() => setIsLoggedIn(false)}>Back to Home</button>
    </div>
  );
}
