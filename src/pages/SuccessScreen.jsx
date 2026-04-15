import { Link } from 'react-router-dom';
import './SuccessScreen.css';

export default function SuccessScreen() {
  const orderNumber = Math.floor(Math.random() * 100000);

  return (
    <div className="success-page">
      <div className="success-container">
        <div className="success-icon">✓</div>
        <h2 className="success-title">Order Confirmed!</h2>
        <div className="success-subtitle">Your water will arrive soon</div>
        
        <div className="order-details">
          <div className="detail-item">
            <span className="detail-label">Order ID</span>
            <span className="detail-value">#{orderNumber}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Delivery Time</span>
            <span className="detail-value">Today, 6-9 PM</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Status</span>
            <span className="detail-value">🚚 On the way</span>
          </div>
        </div>

        <p className="success-message">
          Thank you for your order! Your fresh water delivery is confirmed. 
          You'll receive a notification when our delivery partner is nearby.
        </p>

        <div className="success-actions">
          <Link to="/home" className="home-btn">
            ← Back to Home
          </Link>
          <button className="track-btn">
            📍 Track Order
          </button>
        </div>
      </div>
    </div>
  );
}
