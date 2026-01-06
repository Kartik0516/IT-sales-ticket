// src/features/analysis/analysisSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalTickets: 4,
  openTickets: 3,
  closedTickets: 1,
  pendingTickets: 0,
  avgResponseTime: 1.2,
};

const analysisSlice = createSlice({
  name: "analysis",
  initialState,
  reducers: {
    incrementTickets: (state) => {
      state.totalTickets += 1;
      state.openTickets += 1;
    },
    closeTicket: (state) => {
      state.openTickets -= 1;
      state.closedTickets += 1;
    },
    pendingTicket: (state) => {
      state.pendingTickets += 1;
    },
    resetAnalysis: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  incrementTickets,
  closeTicket,
  pendingTicket,
  resetAnalysis,
} = analysisSlice.actions;

export default analysisSlice.reducer;
