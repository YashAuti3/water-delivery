import { useAppContext } from '../context/AppContext';
import styles from './ProductCard.module.css';

function formatPrice(price) {
  return `₹${price.toFixed(2)}`;
}

export default function ProductCard({ product }) {
  const { state, cartDispatch } = useAppContext();

  // 🔥 current quantity from cart
  const cartItem = state.cart.find(
    (item) => item.product.id === product.id
  );

  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    cartDispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const handleIncrement = () => {
    cartDispatch({ type: 'INCREMENT', payload: product.id });
  };

  const handleDecrement = () => {
    cartDispatch({ type: 'DECREMENT', payload: product.id });
  };

  return (
    <div className={styles.card}>
      <img
        className={styles.image}
        src={product.image}
        alt={product.name}
      />

      <p className={styles.name}>{product.name}</p>
      <span className={styles.volume}>{product.volume}</span>

      <div className={styles.footer}>
        {/* 🔥 CONDITION */}
        {quantity === 0 ? (
          <>
            <span className={styles.price}>
              {formatPrice(product.price)}
            </span>
            <button
              className={styles.addButton}
              onClick={handleAdd}
              type="button"
            >
              Add
            </button>
          </>
        ) : (
          <>
            <span className={styles.price}>
              {formatPrice(product.price)}
            </span>
            <div className={styles.qtyBox}>
              <button onClick={handleDecrement}>−</button>
              <span>{quantity}</span>
              <button onClick={handleIncrement}>+</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}