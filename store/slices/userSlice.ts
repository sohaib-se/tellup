import { createSlice } from '@reduxjs/toolkit';

type UserState = {
  id: string | null;
};

const initialState: UserState = {
  id: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
});

export default userSlice.reducer;
