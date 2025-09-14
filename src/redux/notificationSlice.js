import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: {
    list: [], 
  },
  reducers: {
    addNotification: (state, action) => {
      const id = `notif-${Date.now()}`;
      const time = new Date().toLocaleTimeString();
      state.list.push({ id, message: action.payload, time });
    },
    clearNotifications: (state) => {
      state.list = [];
    },
  },
});

export const { addNotification, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
