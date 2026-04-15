import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './components/MainLayout';

import SplashScreen from './pages/SplashScreen';
import LoginScreen from './pages/LoginScreen';
import HomeScreen from './pages/HomeScreen';
import SubscriptionPage from './pages/SubscriptionPage';
import CartScreen from './pages/CartScreen';
// ❌ CheckoutScreen remove (optional)
import PaymentScreen from './pages/PaymentScreen';
import SuccessScreen from './pages/SuccessScreen';
import ProfileScreen from './pages/ProfileScreen';

function AppRoutes() {
  return (
    <Routes>

      {/* Splash & Login */}
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<LoginScreen />} />

      {/* 🔥 MAIN APP */}
      <Route element={<MainLayout />}>

        <Route path="/home" element={<HomeScreen />} />
        <Route path="/subscriptions" element={<SubscriptionPage />} />

        {/* ✅ Cart */}
        <Route path="/cart" element={<CartScreen />} />

        {/* ❌ REMOVE THIS (ya ignore karo) */}
        {/* <Route path="/checkout/:id" element={<CheckoutScreen />} /> */}

        {/* ✅ Direct Payment */}
        <Route path="/payment" element={<PaymentScreen />} />

        {/* ✅ Success */}
        <Route path="/success" element={<SuccessScreen />} />

        <Route path="/profile" element={<ProfileScreen />} />

      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}

function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
}

export default App;