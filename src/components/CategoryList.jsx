import styles from "./CategoryList.module.css";

export default function CategoryList({ categories, activeCategory, onSelect }) {
  const handleTap = (categoryId) => {
    if (categoryId === activeCategory) {
      onSelect(null);
    } else {
      onSelect(categoryId);
    }
  };

  return (
    <div className={styles.container}>
      {categories.map((category) => (
        <div key={category.id} className={styles.cardWrapper}>
          
          {/* BOX */}
          <button
            className={`${styles.item} ${
              category.id === activeCategory ? styles.active : ""
            }`}
            onClick={() => handleTap(category.id)}
            type="button"
          >
            <img
              className={styles.icon}
              src={category.icon}
              alt={category.name}
            />
          </button>

          {/* 🔥 TEXT OUTSIDE BOX */}
          <span className={styles.label}>{category.name}</span>

        </div>
      ))}
    </div>
  );
}