import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import './PaymentScreen.css';

export default function PaymentScreen() {
  const [method, setMethod] = useState('qr');
  const [showQr, setShowQr] = useState(false);
  const navigate = useNavigate();
  const { cartDispatch } = useAppContext();

  const handleConfirm = () => {
    cartDispatch({ type: 'CLEAR_CART' });
    navigate('/success');
  };

  const handlePayment = () => {
    cartDispatch({ type: 'CLEAR_CART' });
    alert("Payment successful 🎉");
    navigate('/success');
  };

  return (
    <div className="payment-page">
      <div className="page">
        <h2>💳 Payment Method</h2>
        <div className="payment-container">

          <div className="payment-methods">
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                checked={method === 'qr'}
                onChange={() => setMethod('qr')}
              />
              <span className="payment-option-icon">📱</span>
              <span>UPI / Razorpay</span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                checked={method === 'cod'}
                onChange={() => setMethod('cod')}
              />
              <span className="payment-option-icon">💰</span>
              <span>Cash on Delivery</span>
            </label>
          </div>

          {/* OPTIONAL QR UI (can keep or remove) */}
          {method === 'qr' && (
            <div className="qr-section">
              <button
                className="show-qr-btn"
                onClick={() => setShowQr((v) => !v)}
              >
                {showQr ? '🔽 Hide QR' : '📲 Show QR Code'}
              </button>

              {showQr && (
                <div className="qr-display">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=water-delivery-payment"
                    alt="QR code"
                  />
                  <div className="qr-instruction">
                    ✓ Scan this OR use Razorpay below
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 🔥 IMPORTANT CHANGE HERE */}
          <button
            className="confirm-btn"
            onClick={method === 'cod' ? handleConfirm : handlePayment}
          >
            ✓ Confirm & Place Order
          </button>

          <div className="security-badge">
            Secure Payment • 100% Safe
          </div>

        </div>
      </div>
    </div>
  );
}