import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './SplashScreen.module.css';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className={styles.splashScreen} role="status" aria-label="Loading">
      <img
        className={styles.gif}
        src="/assets/splash.gif"
        alt="Water delivery loading"
      />
    </div>
  );
}
