import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '@store/slices/authSlice';
import chatReducer from '@store/slices/chatSlice';
import messageReducer from '@store/slices/messageSlice';
import userReducer from '@store/slices/userSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  chat: chatReducer,
  message: messageReducer,
  user: userReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
