import { createSlice } from "@reduxjs/toolkit";

// ✅ Safe parse
let savedUser = null;
try {
  const stored = localStorage.getItem("user");
  savedUser = stored ? JSON.parse(stored) : null;
} catch (err) {
  console.error("Invalid JSON in localStorage, clearing user:", err);
  localStorage.removeItem("user");
  savedUser = null;
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: savedUser,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("user");
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
