import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import './CheckoutScreen.css';

export default function CheckoutScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, cartDispatch } = useAppContext();
  const { products, cart } = state;
  const decodedId = decodeURIComponent(id);

  const product = products.find((item) => item.id === decodedId);
  if (!product) return <Navigate to="/home" />;

  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 1;

  const changeQty = (delta) => {
    if (delta > 0) {
      cartDispatch({ type: 'INCREMENT', payload: product.id });
    } else if (quantity > 1) {
      cartDispatch({ type: 'DECREMENT', payload: product.id });
    }
  };

  const total = product.price * quantity;

  return (
    <div className="checkout-page">
      <div className="page">
        <h2>✅ Order Summary</h2>
        <div className="checkout-container">
          <div className="product-showcase">
            <img src={product.image} alt={product.name} style={{ width: '160px', height: '160px' }} />
            <h3>{product.name}</h3>
            <p>{product.volume}</p>
          </div>

          <div className="quantity-section">
            <label className="quantity-label">Select Quantity</label>
            <div className="quantity-control">
              <button className="qty-btn" onClick={() => changeQty(-1)}>−</button>
              <span className="qty-display">{quantity}</span>
              <button className="qty-btn" onClick={() => changeQty(1)}>+</button>
            </div>
          </div>

          <div className="price-breakdown">
            <div className="price-row">
              <span>Price per unit</span>
              <span>₹{product.price}</span>
            </div>
            <div className="price-row">
              <span>Quantity</span>
              <span>×{quantity}</span>
            </div>
            <div className="price-row">
              <span>Delivery Fee</span>
              <span>Free</span>
            </div>
            <div className="price-total">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>


          <button className="checkout-btn" onClick={() => navigate('/payment')}>
            Proceed to Payment →
          </button>
          
        </div>
      </div>
    </div>
  );
}
