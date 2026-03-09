import { createSlice } from '@reduxjs/toolkit';

type MessageState = {
  ids: string[];
};

const initialState: MessageState = {
  ids: [],
};

const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {},
});

export default messageSlice.reducer;
