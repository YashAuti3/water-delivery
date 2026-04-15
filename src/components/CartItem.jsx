import { useAppContext } from '../context/AppContext';
import styles from './CartItem.module.css';

export default function CartItem({ item }) {
  const { cartDispatch } = useAppContext();

  return (
    <div className={styles.cartItem}>

      {/* REMOVE BUTTON */}
      <button
        className={styles.removeButton}
        onClick={() =>
          cartDispatch({ type: 'REMOVE_FROM_CART', payload: item.product.id })
        }
        aria-label="Remove item"
      >
        ×
      </button>
      
      <img
        src={item.product.image}
        alt={item.product.name}
        className={styles.image}
      />

      {/* INFO */}
      <div className={styles.info}>
        <p className={styles.name}>{item.product.name}</p>
        <p className={styles.volume}>{item.product.volume}</p>
        <span className={styles.price}>
          ₹{item.product.price.toFixed(2)}
        </span>
      </div>

      {/* CONTROLS */}
      <div className={styles.controls}>
        
        <button
          className={styles.controlButton}
          onClick={() =>
            cartDispatch({ type: 'DECREMENT', payload: item.product.id })
          }
        >
          −
        </button>

        <span className={styles.quantity}>{item.quantity}</span>

        <button
          className={styles.controlButton}
          onClick={() =>
            cartDispatch({ type: 'INCREMENT', payload: item.product.id })
          }
        >
          +
        </button>

      </div>

    </div>
  );
}