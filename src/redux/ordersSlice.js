import { createSlice } from "@reduxjs/toolkit";
import { updateUserProfile } from "./userSlice.js";
import { ORDER_STATUSES } from "../utils/orders.js";

const ORDERS_STORAGE_KEY = "electromart-orders";

function loadOrders() {
  try {
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!savedOrders) {
      return [];
    }
    const parsedOrders = JSON.parse(savedOrders);
    return Array.isArray(parsedOrders) ? parsedOrders : [];
  } catch {
    return [];
  }
}

const ordersSlice = createSlice({
  name: "orders",
  initialState: loadOrders(),
  reducers: {
    orderPlaced(state, action) {
      state.push(action.payload);
    },
    updateOrderItemStatus(state, action) {
      const { orderId, itemId, status, user } = action.payload;
      if (!ORDER_STATUSES.includes(status) || !user) {
        return;
      }

      const order = state.find((entry) => entry.id === orderId);
      const item = order?.items.find((entry) => entry.id === itemId);
      if (!item) {
        return;
      }

      // Only an admin or the seller who owns this item can update its status.
      const isAdmin = user.role === "admin";
      const isItemSeller = user.role === "seller" && item.sellerEmail === user.email;
      if (!isAdmin && !isItemSeller) {
        return;
      }

      item.status = status;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(updateUserProfile, (state, action) => {
      const { oldEmail, profile } = action.payload;
      const email = profile.email.trim().toLowerCase();
      state.forEach((order) => {
        if (order.userEmail === oldEmail) order.userEmail = email;
        order.items.forEach((item) => {
          if (item.sellerEmail === oldEmail) item.sellerEmail = email;
        });
      });
    });
  },
});

export const { orderPlaced, updateOrderItemStatus } = ordersSlice.actions;
export default ordersSlice.reducer;
