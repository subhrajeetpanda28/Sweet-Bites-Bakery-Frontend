import React, { useContext, useState } from "react";
import "../styles/Cart.css";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  const [orderPlaced, setOrderPlaced] = useState(false); // ✅ popup state

  const totalAmount = cart.reduce(
    (total, item) => total + parseFloat(item.price) * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    if (cart.length === 0) return; // Do nothing if cart is empty
    setOrderPlaced(true);
    clearCart(); // clear cart after order
  };

  const closePopup = () => {
    setOrderPlaced(false);
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 && !orderPlaced ? (
        <p className="empty">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={`${item.id}-${item.name}`}>
                <img src={item.image} loading="lazy" alt={item.name} />
                <div className="cart-info">
                  <h4>{item.name}</h4>
                  <p>₹ {item.price} /-</p>
                  <div className="quantity">
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id, item.name, item.image)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        increaseQuantity(item.id, item.name, item.image)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="remove"
                    onClick={() =>
                      removeFromCart(item.id, item.name, item.image)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Total: ₹ {totalAmount.toFixed(2)} /-</h3>
            <div className="btn-group">
              <button
                className="checkout-btn place-order"
                onClick={handlePlaceOrder}
              >
                Place Order
              </button>
              <button className="checkout-btn clear-cart" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>


        </>
      )}

      {/* ✅ Popup Modal */}
      {orderPlaced && (
        <div className="order-popup">
          <div className="popup-content">
            <h3>🎉 Order Placed Successfully!</h3>
            <p>Thank you for your purchase. Your order is confirmed.</p>
            <button className="checkout-btn" onClick={closePopup}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
