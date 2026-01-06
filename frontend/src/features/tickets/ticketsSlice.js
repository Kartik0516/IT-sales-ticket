import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchTickets = createAsyncThunk(
  "tickets/fetchTickets",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.get("/tickets");
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Error fetching tickets");
    }
  }
);

export const createTicket = createAsyncThunk(
  "tickets/createTicket",
  async (ticketData, thunkAPI) => {
    try {
      const { data } = await api.post("/tickets", ticketData);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Error creating ticket");
    }
  }
);

const ticketSlice = createSlice({
  name: "tickets",
  initialState: {
    tickets: [],
    loading: false,
    error: null,
    filterPriority: "All",
    filterStatus: "All",
  },
  reducers: {
    setPriorityFilter: (state, action) => {
      state.filterPriority = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.filterStatus = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false;
        state.tickets = action.payload;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.tickets.unshift(action.payload);
      });
  },
});

export const { setPriorityFilter, setStatusFilter } = ticketSlice.actions;
export default ticketSlice.reducer;
