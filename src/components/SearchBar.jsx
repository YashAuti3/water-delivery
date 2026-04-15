import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>

      {/* 🔍 Icon */}
      <span className={styles.icon}>🔍</span>

      {/* Input */}
      <input
        className={styles.input}
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

    </div>
  );
}