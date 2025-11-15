import { createSlice } from "@reduxjs/toolkit";

const LS_KEY = "rtk_users_v1";

const loadInitial = () => {
  try {
    const s = localStorage.getItem(LS_KEY);
    if (s) return JSON.parse(s);
  } catch (e) {}
  return [
    { id: 1, fullName: "John Doe", age: 30, country: "USA" },
    { id: 2, fullName: "Sara Ali", age: 25, country: "Morocco" },
  ];
};

const initialState = {
  list: loadInitial(),
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser(state, action) {
      const id = Date.now();
      state.list.push({ id, ...action.payload });
      localStorage.setItem(LS_KEY, JSON.stringify(state.list));
    },
    updateUser(state, action) {
      const idx = state.list.findIndex((u) => u.id === action.payload.id);
      if (idx !== -1) {
        state.list[idx] = action.payload;
        localStorage.setItem(LS_KEY, JSON.stringify(state.list));
      }
    },
    deleteUser(state, action) {
      state.list = state.list.filter((u) => u.id !== action.payload);
      localStorage.setItem(LS_KEY, JSON.stringify(state.list));
    },

    clearAll(state) {
      state.list = [];
      localStorage.removeItem(LS_KEY);
    },
  },
});

export const { addUser, updateUser, deleteUser, clearAll } = usersSlice.actions;
export default usersSlice.reducer;
