import { createSlice } from '@reduxjs/toolkit';

type ChatState = {
  ids: string[];
};

const initialState: ChatState = {
  ids: [],
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {},
});

export default chatSlice.reducer;
