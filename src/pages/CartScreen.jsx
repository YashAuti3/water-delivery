import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import './CartScreen.css';

export default function CartScreen() {
  const { state, cartDispatch } = useAppContext();
  const { cart } = state;

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const hasItems = cart.length > 0;

  return (
    <div className="cart-page">
      <div className="page">
        <h2>🛒 Your Cart</h2>

        {!hasItems ? (
          <div className="empty-cart">
            <div className="empty-icon">🚰</div>
            <p>Your cart is empty</p>
            <p style={{ fontSize: '0.9rem', marginTop: '-10px' }}>
              Grab a bottle and refresh your vibe
            </p>

            <Link className="browse-btn" to="/home">
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            {/* 🛍️ CART ITEMS */}
            <div className="cart-list">
              {cart.map((item) => (
                <div key={item.product.id} className="cart-item">
                  
                  {/* REMOVE BUTTON */}
                  <button
                    className="remove-btn"
                    onClick={() =>
                      cartDispatch({ type: 'REMOVE_FROM_CART', payload: item.product.id })
                    }
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                  
                  <div className="cart-item-image">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                    />
                  </div>

                  <div className="cart-item-info">
                    <div className="cart-item-name">
                      {item.product.name}
                    </div>

                    <div className="cart-item-details">
                      <span>Qty: {item.quantity}</span>
                      <span>•</span>
                      <span>₹{item.product.price} each</span>
                    </div>
                  </div>

                  <div className="cart-item-price">
                    ₹{(item.product.price * item.quantity).toFixed(2)}
                  </div>

                </div>
              ))}
            </div>

            {/* 💰 SUMMARY */}
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <span>₹0 (Free)</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* 🔥 DIRECT PAYMENT BUTTON */}
            <Link className="checkout-link" to="/payment">
              Proceed to Checkout →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}