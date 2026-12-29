import { createSlice } from "@reduxjs/toolkit";

export const USER_ROLES = ["admin", "seller", "user"];
export const DEMO_ADMIN_EMAIL = "admin@electromart.demo";

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    users: [],
    currentUser: null,
    favoritesByUser: {},
  },
  reducers: {
    userRegister(state, action) {
      const email = action.payload.email.trim().toLowerCase();
      state.users.push({
        ...action.payload,
        email,
        status: "Active",
        role: email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      });
    },
    userLogin(state, action) {
      state.currentUser = action.payload;
    },
    userLogout(state) {
      state.currentUser = null;
    },
    changeUserRole(state, action) {
      const { email, role } = action.payload;
      if (!USER_ROLES.includes(role) || email === DEMO_ADMIN_EMAIL) {
        return;
      }

      const user = state.users.find((item) => item.email === email);
      if (!user) {
        return;
      }

      user.role = role;
      if (state.currentUser?.email === email) {
        state.currentUser.role = role;
      }
    },
    changeUserStatus(state, action) {
      const { email, status } = action.payload;
      const account = state.users.find((item) => item.email === email);
      if (!account) {
        return;
      }
      const isProtectedAdmin = account.role === "admin" || email === DEMO_ADMIN_EMAIL;
      const isValidStatus = ["Active", "Inactive"].includes(status);
      if (isProtectedAdmin || !isValidStatus) {
        return;
      }
      account.status = status;
      if (state.currentUser?.email === email && status === "Inactive") {
        state.currentUser = null;
      }
    },
    updateUserProfile(state, action) {
      const { oldEmail, profile } = action.payload;
      const account = state.users.find((item) => item.email === oldEmail);
      if (!account) {
        return;
      }

      const email = profile.email.trim().toLowerCase();
      const normalizedProfile = { ...profile, email };
      Object.assign(account, normalizedProfile);
      if (state.currentUser?.email === oldEmail) {
        state.currentUser = { ...state.currentUser, ...normalizedProfile };
      }
      if (email !== oldEmail && state.favoritesByUser[oldEmail]) {
        state.favoritesByUser[email] = state.favoritesByUser[oldEmail];
        delete state.favoritesByUser[oldEmail];
      }
    },
    favoriteToggled(state, action) {
      const key = getUserKey(state);
      const favorites = state.favoritesByUser[key] || [];
      const productId = action.payload;
      if (favorites.includes(productId)) {
        state.favoritesByUser[key] = favorites.filter((id) => id !== productId);
      } else {
        state.favoritesByUser[key] = [...favorites, productId];
      }
    },
  },
});

export const {
  userRegister,
  userLogin,
  userLogout,
  changeUserRole,
  changeUserStatus,
  updateUserProfile,
  favoriteToggled,
} = userSlice.actions;

export default userSlice.reducer;
