import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Firebase user objects carry non-serializable internals; we only
        // ever store the plain { uid, email } shape, but keep this narrow
        // ignore in case a raw user object slips through during dev.
        ignoredActions: ["auth/setUser"],
      },
    }),
});
