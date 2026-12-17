import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice.js';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Save updates so the cart is still here after a browser refresh.
store.subscribe(() => {
  localStorage.setItem('shopping-cart', JSON.stringify(store.getState().cart.items));
});
