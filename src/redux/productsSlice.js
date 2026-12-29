import { createSlice } from "@reduxjs/toolkit";
import starterProducts, { refreshStarterImage } from "../data/products.js";
import { updateUserProfile } from "./userSlice.js";

const STORAGE_KEY = "electromart-products";

function loadProducts() {
  try {
    const savedProducts = localStorage.getItem(STORAGE_KEY);
    if (!savedProducts) {
      return starterProducts;
    }
    const products = JSON.parse(savedProducts);
    return Array.isArray(products) ? products.map(refreshStarterImage) : starterProducts;
  } catch {
    return starterProducts;
  }
}

const productsSlice = createSlice({
  name: "products",
  initialState: loadProducts(),
  reducers: {
    productAdded(state, action) {
      const nextId = Math.max(Date.now(), ...state.map((product) => product.id + 1));
      state.push({ ...action.payload, id: nextId });
    },
    productUpdated(state, action) {
      const index = state.findIndex((product) => product.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    productDeleted(state, action) {
      return state.filter((product) => product.id !== action.payload);
    },
    stockPurchased(state, action) {
      action.payload.forEach((item) => {
        const product = state.find((device) => device.id === item.id);
        if (product) {
          product.stock = Math.max(0, product.stock - item.quantity);
        }
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(updateUserProfile, (state, action) => {
      const { oldEmail, profile } = action.payload;
      const email = profile.email.trim().toLowerCase();
      state.forEach((product) => {
        if (product.sellerEmail === oldEmail) product.sellerEmail = email;
      });
    });
  },
});

export const {
  productAdded,
  productUpdated,
  productDeleted,
  stockPurchased,
} = productsSlice.actions;
export default productsSlice.reducer;
