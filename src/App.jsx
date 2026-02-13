import React, { useState, useRef, useEffect } from 'react';
import './App.css';

const App = () => {
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(null);
  const [paid, setPaid] = useState(false);

  const paymentRef = useRef(null);

  const menu = [
    { id: 1, name: 'Samosa', price: 10 },
    { id: 2, name: 'Coffee', price: 15 },
    { id: 3, name: 'Veg Puff', price: 25 },
    { id: 4, name: 'Sooda', price: 12 },
  ];

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleAdd = (item) => {
    const exist = cart.find(i => i.id === item.id);

    if (exist) {
      setCart(
        cart.map(i =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const handleRemove = (item) => {
    const exist = cart.find(i => i.id === item.id);

    if (!exist) return;

    if (exist.qty === 1) {
      setCart(cart.filter(i => i.id !== item.id));
    } else {
      setCart(
        cart.map(i =>
          i.id === item.id ? { ...i, qty: i.qty - 1 } : i
        )
      );
    }
  };

  const handleOrder = () => {
    if (total === 0) return;
    setToken(Math.floor(1000 + Math.random() * 9000));
  };

  const handlePayment = () => {
    setPaid(true);
  };

  const clearAll = () => {
    setCart([]);
    setToken(null);
    setPaid(false);
  };

  useEffect(() => {
    if (token && paymentRef.current) {
      paymentRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [token]);

  return (
    <div className="app">
      <h1>🍽 Smart Canteen</h1>
      <p className="subtitle">QR Based Digital Ordering</p>

      <div className="sections">
        
        <div className="menu-box">
          <h3>Menu</h3>

          {menu.map(item => (
            <div className="menu-item" key={item.id}>
              <span>{item.name}</span>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="add-btn" onClick={() => handleAdd(item)}>
                  + Add
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => handleRemove(item)}
                  disabled={!cart.some(i => i.id === item.id)}
                >
                  − Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
   
        <div className="order-box">
          <h3>Your Order</h3>

          {cart.length === 0 && (
            <p className="empty">No items added</p>
          )}

          {cart.map((item) => (
            <div key={item.id} className="order-item">
              {item.name} x {item.qty} - ₹{item.price * item.qty}
            </div>
          ))}

          <hr />
          <h4>Total: ₹{total}</h4>

          <button
            className="order-btn"
            disabled={total === 0}
            onClick={handleOrder}
          >
            Generate Token
          </button>
        </div>
      </div>

      {token && !paid && (
        <div className="payment-box" ref={paymentRef}>
          <h2>🎟 Token: {token}</h2>
          <p className="pay-amount">Pay ₹{total}</p>

          <div className="qr-box">
            <div className="qr">QR</div>
            <p>Scan & Pay using any UPI app</p>
          </div>

          <button className="pay-btn" onClick={handlePayment}>
            Payment Done
          </button>
        </div>
      )}

      {paid && (
        <div className="success-box">
          <h2>✅ Payment Successful</h2>
          <p>Order confirmed. Collect at counter</p>

          <button className="clear-btn" onClick={clearAll}>
            New Order
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
