import { useState, useEffect, useCallback } from 'react';
import styles from './Banner.module.css';

const banners = [
  { src: '/assets/banners/banner1.jpg', alt: 'Water bottle mineral' },
  { src: '/assets/banners/banner2.jpg', alt: 'Water splash wave' },
  { src: '/assets/banners/banner3.jpg', alt: 'World Water Day' },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className={styles.carousel} aria-label="Promotional banners">
      <div
        className={styles.track}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner, i) => (
          <img
            key={i}
            className={styles.slide}
            src={banner.src}
            alt={banner.alt}
          />
        ))}
      </div>
      <div className={styles.dots}>
        {banners.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.activeDot : ''}`}
            onClick={() => setCurrent(i)}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
