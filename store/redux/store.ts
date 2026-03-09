import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '@store/redux/rootReducer';

export const store = configureStore({
  reducer: rootReducer,
});

export type AppDispatch = typeof store.dispatch;
