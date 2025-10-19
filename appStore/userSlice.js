import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: [],
  reducers: {
    setUsers: (state, action) => action.payload,
    updateUser: (state, action) => {
      const { id, updatedData } = action.payload;
      const index = state.findIndex((user) => user.id === id);
      if (index !== -1) state[index] = { ...state[index], ...updatedData };
    },
    deleteUser: (state, action) => state.filter((user) => user.id !== action.payload),
  },
});

export const { setUsers, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;
