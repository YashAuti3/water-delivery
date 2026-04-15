import { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import Banner from '../components/Banner';
import CategoryList from '../components/CategoryList';
import ProductCard from '../components/ProductCard';
import styles from './HomeScreen.module.css';

export default function HomeScreen() {
  const { state } = useAppContext();
  const { products, categories, userProfile } = state;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);

  // 🔥 MAIN FILTER LOGIC
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {

      // 👉 If search is active → ONLY search filter
      if (searchQuery.trim() !== '') {
        return `${product.name} ${product.volume}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      }

      // 👉 If no search → category filter
      return (
        activeCategory === null ||
        product.category === activeCategory
      );
    });
  }, [products, searchQuery, activeCategory]);

  return (
    <div className={styles.container}>

      {/* ✅ Delivery Address */}
      <section className={styles.deliveryAddress}>
        <span className={styles.deliveryLabel}>Delivery to</span>
        <span className={styles.address}>
          {userProfile.deliveryAddress}
        </span>
      </section>

      {/* ✅ Search Bar */}
      <SearchBar
        value={searchQuery}
        onChange={(val) => {
          setSearchQuery(val);
          setActiveCategory(null); // 🔥 reset category on search
        }}
      />

      {/* ✅ Banner */}
      <Banner />

      {/* ✅ Categories */}
      <CategoryList
        categories={categories}
        activeCategory={activeCategory}
        onSelect={(cat) => {
          setActiveCategory(cat);
          setSearchQuery(''); // 🔥 reset search when category clicked
        }}
      />

      {/* ✅ Products */}
      <section className={styles.productsSection}>
        <h2 className={styles.sectionHeading}>
          Most Popular Products
        </h2>

        {filteredProducts.length > 0 ? (
          <div className={styles.productGrid}>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <p className={styles.noResults}>
            No products found 😢
          </p>
        )}
      </section>

    </div>
  );
}