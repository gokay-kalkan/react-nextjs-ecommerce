import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice';
import categoryReducer from './features/categorySlice';
import productReducer from './features/productSlice';
import basketReducer from './features/basketSlice';
import addressReducer from './features/adressSlice';
import orderReducer from './features/orderSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    category: categoryReducer,
     product: productReducer,
     basket:basketReducer,
    address:addressReducer,
    order:orderReducer,

  },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({serializableCheck:false,}),});




export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;