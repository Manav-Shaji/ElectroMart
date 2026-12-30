import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice.js";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import ordersReducer from "./ordersSlice.js";

const USER_STORAGE_KEY = "electromart-user-state";
const PRODUCTS_STORAGE_KEY = "electromart-products";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

const savedUserState = loadFromStorage(USER_STORAGE_KEY, {
  users: [],
  currentUser: null,
  favoritesByUser: {},
});
const savedAccount = savedUserState.users.find(account => account.email === savedUserState.currentUser?.email);
if (String(savedAccount?.status).toLowerCase() === "inactive") {
  savedUserState.currentUser = null;
}

const store = configureStore({
  reducer: {
    user: userReducer,
    theme: themeReducer,
    products: productsReducer,
    orders: ordersReducer,
  },
  preloadedState: {
    user: savedUserState,
  },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

// Save only the data that changed after an action.
let previousState = null;

store.subscribe(() => {
  const state = store.getState();

  if (state.user !== previousState?.user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
  }
  if (state.theme !== previousState?.theme) {
    localStorage.setItem("theme", state.theme.mode);
  }
  if (state.products !== previousState?.products) {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(state.products));
  }
  if (state.orders !== previousState?.orders) {
    localStorage.setItem("electromart-orders", JSON.stringify(state.orders));
  }
  previousState = state;

  if (state.theme.mode !== currentTheme) {
    currentTheme = state.theme.mode;
    document.documentElement.dataset.theme = currentTheme;
  }
});

export default store;
