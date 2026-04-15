import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./ProfileScreen.css";

export default function Profile({ user, onLogout }) {

  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(true);
  const [smsUpdates, setSmsUpdates] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [showContactUs, setShowContactUs] = useState(false);
  const [showTrackOrder, setShowTrackOrder] = useState(false);

  const [addressData, setAddressData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
  });

  const [editAddress, setEditAddress] = useState({ ...addressData });

  const [userName, setUserName] = useState(user?.name || '');
  const [editUserName, setEditUserName] = useState(user?.name || '');
  const [userEmail, setUserEmail] = useState(user?.email || '');
  const [editUserEmail, setEditUserEmail] = useState(user?.email || '');
  const [userMobile, setUserMobile] = useState('');
  const [editUserMobile, setEditUserMobile] = useState('');

  // LOAD FROM LOCAL STORAGE
  useEffect(() => {
    if (!user?.email) return;

    const savedAddress = localStorage.getItem(`address_${user.email}`);
    if (savedAddress) {
      const parsed = JSON.parse(savedAddress);
      setAddressData(parsed);
      setEditAddress(parsed);
    }

    const savedName = localStorage.getItem(`name_${user.email}`);
    if (savedName) {
      setUserName(savedName);
      setEditUserName(savedName);
    }

    const savedMobile = localStorage.getItem(`mobile_${user.email}`);
    if (savedMobile) {
      setUserMobile(savedMobile);
      setEditUserMobile(savedMobile);
    }

    const savedEmail = localStorage.getItem(`email_${user.email}`);
    if (savedEmail) {
      setUserEmail(savedEmail);
      setEditUserEmail(savedEmail);
    }
  }, [user?.email]);

  // HANDLERS
  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setEditAddress({ ...editAddress, [name]: value });
  };

  const handleSaveAddress = () => {
    if (!user?.email) return;
    localStorage.setItem(`address_${user.email}`, JSON.stringify(editAddress));
    setAddressData(editAddress);
    setShowAddressModal(false);
  };

  const handleEditAddress = () => {
    setEditAddress(addressData);
    setShowAddressModal(true);
  };

  const handleSaveProfile = () => {
    if (!user?.email) return;
    localStorage.setItem(`name_${user.email}`, editUserName);
    localStorage.setItem(`email_${user.email}`, editUserEmail);
    localStorage.setItem(`mobile_${user.email}`, editUserMobile);
    setUserName(editUserName);
    setUserEmail(editUserEmail);
    setUserMobile(editUserMobile);
    setShowEditProfileModal(false);
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
      navigate('/home', { replace: true });
  };

  const hasAddress =
    addressData.street || addressData.city || addressData.state;

  return (
    <div className="profile-page">
      <div className="page">

        {/* HEADER */}
        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <div className="profile-name">Hello, {userName || 'User'}</div>
          <div className="profile-email">{userEmail || user?.email}</div>
          {userMobile && <div className="profile-mobile">📱 {userMobile}</div>}
        </div>

        <div className="profile-sections">

          {/* ADDRESS */}
          <div className="profile-section">
            <div className="profile-section-title">📍 Address</div>

            {hasAddress ? (
              <>
                <div className="profile-info-item">
                  <span className="info-label">Street</span>
                  <span className="info-value">{addressData.street}</span>
                </div>

                <div className="profile-info-item">
                  <span className="info-label">City</span>
                  <span className="info-value">{addressData.city}</span>
                </div>

                <div className="profile-info-item">
                  <span className="info-label">State</span>
                  <span className="info-value">{addressData.state}</span>
                </div>

                <div className="profile-info-item">
                  <span className="info-label">Zip Code</span>
                  <span className="info-value">{addressData.zipCode}</span>
                </div>

                {addressData.phone && (
                  <div className="profile-info-item">
                    <span className="info-label">Phone</span>
                    <span className="info-value">{addressData.phone}</span>
                  </div>
                )}

                <button className="update-address-btn" onClick={handleEditAddress}>
                  ✏️ Update Address
                </button>
              </>
            ) : (
              <div className="empty-address">
                <span className="empty-icon">📪</span>
                <p>No address added yet</p>
                <button className="add-address-btn" onClick={() => setShowAddressModal(true)}>
                  + Add Address
                </button>
              </div>
            )}
          </div>

          {/* SETTINGS */}
          <div className="profile-section">
            <div className="profile-section-title">⚙️ Settings</div>

            <ul className="settings-list">
              <li className="settings-item">
                <span>Notifications</span>
                <button
                  className={`settings-toggle ${notifications ? 'active' : ''}`}
                  onClick={() => setNotifications(!notifications)}
                />
              </li>

              <li className="settings-item">
                <span>SMS Updates</span>
                <button
                  className={`settings-toggle ${smsUpdates ? 'active' : ''}`}
                  onClick={() => setSmsUpdates(!smsUpdates)}
                />
              </li>
            </ul>
          </div>

          {/* ACTIONS */}
          <div className="profile-section">
            <div className="profile-actions">
              <button className="action-btn edit-btn" onClick={() => setShowEditProfileModal(true)}>
                ✏️ Edit Profile
              </button>

              <button className="action-btn track-btn" onClick={() => setShowTrackOrder(true)}>
                🚚 Track Order
              </button>

              <button className="action-btn logout-btn" onClick={handleLogout}>
                🚪 Logout
              </button>
            </div>
          </div>

          {/* HELP CENTER */}
          <div className="profile-section">
            <div className="profile-section-title">❓ Help & Support</div>

            <ul className="help-list">
              <li className="help-item" onClick={() => setShowHelpCenter(true)}>
                <span className="help-icon">📚</span>
                <span>Help Center</span>
              </li>

              <li className="help-item" onClick={() => setShowContactUs(true)}>
                <span className="help-icon">📞</span>
                <span>Contact Us</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ADDRESS MODAL */}
      {showAddressModal && (
        <div className="modal-overlay" onClick={() => setShowAddressModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>{hasAddress ? 'Update Delivery Address' : 'Add Delivery Address'}</h2>
              <button className="modal-close" onClick={() => setShowAddressModal(false)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Street Address</label>
                <input name="street" value={editAddress.street} onChange={handleAddressChange} />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input name="city" value={editAddress.city} onChange={handleAddressChange} />
                </div>

                <div className="form-group">
                  <label>State</label>
                  <input name="state" value={editAddress.state} onChange={handleAddressChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Zip Code</label>
                  <input name="zipCode" value={editAddress.zipCode} onChange={handleAddressChange} />
                </div>

                <div className="form-group">
                  <label>Phone</label>
                  <input name="phone" value={editAddress.phone} onChange={handleAddressChange} />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowAddressModal(false)}>Cancel</button>
              <button className="btn-save" onClick={handleSaveAddress}>Save Address</button>
            </div>

          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      {showEditProfileModal && (
        <div className="modal-overlay" onClick={() => setShowEditProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>Edit Profile</h2>
              <button className="modal-close" onClick={() => setShowEditProfileModal(false)}>✕</button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Full Name</label>
                <input value={editUserName} onChange={(e) => setEditUserName(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input value={editUserEmail} onChange={(e) => setEditUserEmail(e.target.value)} />
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="Enter your mobile number" 
                  value={editUserMobile} 
                  onChange={(e) => setEditUserMobile(e.target.value)} 
                />
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowEditProfileModal(false)}>Cancel</button>
              <button className="btn-save" onClick={handleSaveProfile}>Save Profile</button>
            </div>

          </div>
        </div>
      )}

      {/* HELP CENTER MODAL */}
      {showHelpCenter && (
        <div className="modal-overlay" onClick={() => setShowHelpCenter(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>📚 Help Center</h2>
              <button className="modal-close" onClick={() => setShowHelpCenter(false)}>✕</button>
            </div>

            <div className="modal-body help-content">
              <div className="faq-item">
                <h3>❓ How to place an order?</h3>
                <p>Browse products, add to cart, proceed to checkout, and confirm your delivery address.</p>
              </div>

              <div className="faq-item">
                <h3>🚚 How to track my order?</h3>
                <p>You can track your order status through the order history in your profile.</p>
              </div>

              <div className="faq-item">
                <h3>💰 What are delivery charges?</h3>
                <p>Delivery charges depend on your location and order value. Check during checkout.</p>
              </div>

              <div className="faq-item">
                <h3>❌ How to cancel an order?</h3>
                <p>Contact our support team immediately after placing your order for cancellation.</p>
              </div>

              <div className="faq-item">
                <h3>💳 Payment methods accepted?</h3>
                <p>We accept Cash on Delivery and UPI/QR code payments for your convenience.</p>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-close" onClick={() => setShowHelpCenter(false)}>Close</button>
            </div>

          </div>
        </div>
      )}

      {/* CONTACT US MODAL */}
      {showContactUs && (
        <div className="modal-overlay" onClick={() => setShowContactUs(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>📞 Contact Us</h2>
              <button className="modal-close" onClick={() => setShowContactUs(false)}>✕</button>
            </div>

            <div className="modal-body contact-content">
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <div className="contact-info">
                  <h3>Phone</h3>
                  <p>+91-9999-999-999</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div className="contact-info">
                  <h3>Email</h3>
                  <p>support@waterapp.com</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">🕐</span>
                <div className="contact-info">
                  <h3>Support Hours</h3>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div className="contact-info">
                  <h3>Address</h3>
                  <p>Water Delivery App, Service Center, City</p>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-close" onClick={() => setShowContactUs(false)}>Close</button>
            </div>

          </div>
        </div>
      )}

      {/* TRACK ORDER MODAL */}
      {showTrackOrder && (
        <div className="modal-overlay" onClick={() => setShowTrackOrder(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <div className="modal-header">
              <h2>🚚 Track Your Order</h2>
              <button className="modal-close" onClick={() => setShowTrackOrder(false)}>✕</button>
            </div>

            <div className="modal-body order-tracking">
              <div className="no-orders">
                <span className="no-orders-icon">📦</span>
                <h3>No Active Orders</h3>
                <p>You don't have any active orders at the moment.</p>
                <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '8px' }}>
                  Place an order to start tracking!
                </p>
              </div>

              <div className="sample-order" style={{ display: 'none' }}>
                <div className="order-item">
                  <h4>Order #12345</h4>
                  <p className="order-date">Placed on: April 1, 2026</p>
                  
                  <div className="tracking-timeline">
                    <div className="timeline-item completed">
                      <div className="timeline-marker">✓</div>
                      <div className="timeline-text">
                        <p className="timeline-title">Order Confirmed</p>
                        <p className="timeline-time">10:30 AM</p>
                      </div>
                    </div>

                    <div className="timeline-item completed">
                      <div className="timeline-marker">✓</div>
                      <div className="timeline-text">
                        <p className="timeline-title">Package Prepared</p>
                        <p className="timeline-time">10:45 AM</p>
                      </div>
                    </div>

                    <div className="timeline-item active">
                      <div className="timeline-marker">📍</div>
                      <div className="timeline-text">
                        <p className="timeline-title">Out for Delivery</p>
                        <p className="timeline-time">11:15 AM</p>
                      </div>
                    </div>

                    <div className="timeline-item">
                      <div className="timeline-marker">📦</div>
                      <div className="timeline-text">
                        <p className="timeline-title">Delivered</p>
                        <p className="timeline-time">Pending</p>
                      </div>
                    </div>
                  </div>

                  <div className="order-status">
                    <p><strong>Status:</strong> Out for Delivery</p>
                    <p><strong>Estimated Time:</strong> 12:00 PM - 1:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-close" onClick={() => setShowTrackOrder(false)}>Close</button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}