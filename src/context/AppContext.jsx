import { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import productData from "../data/products.js";

const CART_STORAGE_KEY = 'water-app-cart';
const PROFILE_STORAGE_KEY = 'water-app-profile';
const USER_STORAGE_KEY = 'water-app-user';

const defaultProfile = {
  name: 'John Doe',
  deliveryAddress: '123 Water Street',
};

/* 🔥 ADD THESE REDUCERS (MAIN FIX) */

// CART REDUCER
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.find(
        (item) => item.product.id === action.payload.id
      );

      if (existing) {
        return state.map((item) =>
          item.product.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...state, { product: action.payload, quantity: 1 }];
    }

    case "INCREMENT":
      return state.map((item) =>
        item.product.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case "DECREMENT":
      return state
        .map((item) =>
          item.product.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case "REMOVE_FROM_CART":
      return state.filter((item) => item.product.id !== action.payload);

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

// PROFILE REDUCER
function profileReducer(state, action) {
  switch (action.type) {
    case "UPDATE_PROFILE":
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

/* 🔥 EXISTING CODE (UNCHANGED LOGIC) */

function safeGetItem(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

const AppContext = createContext(undefined);

// AUTH REDUCER
function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return action.payload;
    case "LOGOUT":
      return null;
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const initialCart = safeGetItem(CART_STORAGE_KEY, []);
  const initialProfile = safeGetItem(PROFILE_STORAGE_KEY, defaultProfile);
  const initialUser = safeGetItem(USER_STORAGE_KEY, null);

  const [cart, cartDispatch] = useReducer(cartReducer, initialCart);
  const [userProfile, profileDispatch] = useReducer(profileReducer, initialProfile);
  const [user, authDispatch] = useReducer(authReducer, initialUser);

  useEffect(() => {
    safeSetItem(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    safeSetItem(PROFILE_STORAGE_KEY, userProfile);
  }, [userProfile]);

  useEffect(() => {
    safeSetItem(USER_STORAGE_KEY, user);
  }, [user]);

  const state = useMemo(() => ({
    cart,
    userProfile,
    user,
    products: productData.products,
    categories: productData.categories,
  }), [cart, userProfile, user]);

  const value = useMemo(() => ({ state, cartDispatch, profileDispatch, authDispatch }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return ctx;
}