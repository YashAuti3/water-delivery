import { useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import styles from './BottomNavigation.module.css';

const tabs = [
  { label: 'Home', path: '/home' },
  { label: 'Subscriptions', path: '/subscriptions' },
  { label: 'Cart', path: '/cart' },
  { label: 'Profile', path: '/profile' },
];

function TabIcon({ label }) {
  switch (label) {
    case 'Home':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
        </svg>
      );
    case 'Subscriptions':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      );
    case 'Cart':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
      );
    case 'Profile':
      return (
        <svg viewBox="0 0 24 24">
          <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function BottomNavigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = useAppContext();

  const cartItemCount = state.cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className={styles.nav}>
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;

        return (
          <button
            key={tab.path}
            className={`${styles.tab} ${
              isActive ? styles.active : ''
            }`}
            onClick={() => navigate(tab.path)}
            type="button"
          >
            {/* ICON */}
            <TabIcon label={tab.label} />

            {/* 🔴 CART BADGE */}
            {tab.label === 'Cart' && cartItemCount > 0 && (
              <span className={styles.badge}>
                {cartItemCount}
              </span>
            )}

            
            {tab.label === 'Cart' ? (
              <span className={styles.label}>{tab.label}</span>
              
            ) : (
              <span className={styles.label}>
                {tab.label}
              </span>
            )}

          </button>
        );
      })}
    </nav>
  );
}