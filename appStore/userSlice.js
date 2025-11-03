import { createSlice } from "@reduxjs/toolkit";

/**
 * Creates a Redux Toolkit slice to manage the state of the user list.
 * Parameters: None.
 * This slice defines the initial state (an empty array) and three reducer functions for managing the user list: setting the initial list, updating a user by ID, and deleting a user by ID.
 */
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
