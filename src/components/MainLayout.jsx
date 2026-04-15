import { Outlet } from 'react-router-dom';
import BottomNavigation from './BottomNavigation';
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div className={styles.layout}>
      <BottomNavigation />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}
