import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../store/slices/authSlice'
import chatReducer from '../store/slices/chatSlice'
const store = configureStore({
  reducer: {
    auth :authReducer,
    chat :chatReducer,

  },
});

export default store;
