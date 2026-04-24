import { configureStore } from '@reduxjs/toolkit';
import fsReducer from './fsSlice';

export const store = configureStore({
  reducer: {
    fs: fsReducer,
  },
  middleware: (getDefault) =>
    getDefault({
      serializableCheck: false, // expandedIds is an array but treated like Set
    }),
});

export default store;
