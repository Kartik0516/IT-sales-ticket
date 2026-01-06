import { configureStore } from "@reduxjs/toolkit";
import ticketReducer from "../features/tickets/ticketsSlice";
import analysisReducer from "../features/analytics/analyticsSlice";
import userReducer from "../features/user/userSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    tickets: ticketReducer,
    analysis: analysisReducer,
  },
});

export default store;
