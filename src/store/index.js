import { configureStore } from '@reduxjs/toolkit';
import auth from './authSlice.js';
import products from './productsSlice.js';
import orders from './ordersSlice.js';
import users from './usersSlice.js';

const store = configureStore({ reducer: { auth, products, orders, users } });
export default store;
