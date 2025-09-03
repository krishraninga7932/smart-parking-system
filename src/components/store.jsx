import React from "react";
import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

export const fetchSlotes = createAsyncThunk("slots/fetchSlotes", async () => {
  const saved = JSON.parse(localStorage.getItem("ParkingSlots"));
  if (saved && saved.length > 0) return saved;

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          vehicle: "Car",
          vnumber: "GJ05AB7485",
        },
        {
          id: 2,
          vehicle: "Bus",
          vnumber: "GJ05AB4485",
        },
        {
          id: 3,
          vehicle: "Bike",
          vnumber: "MH01AB7485",
        },
        {
          id: 4,
          vehicle: "JCB",
          vnumber: "MH05AB7485",
        },
      ]);
    }, 2000);
  });
});

const parkingSlice = createSlice({
  name: "slots",
  initialState: {
    list: [],
    progress: "idle",
    error: null,
  },
  reducers: {
    addSlot: (state, action) => {
      state.list.push(action.payload);
    },
    removeSlot: (state, action) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSlotes.pending, (state) => {
        state.progress = "Loading";
      })
      .addCase(fetchSlotes.fulfilled, (state, action) => {
        state.progress = "Successfull";
        state.list = action.payload;
      })
      .addCase(fetchSlotes.rejected, (state) => {
        state.progress = "Failed";
        state.error = "Failed";
      });
  },
});

export const { addSlot, removeSlot } = parkingSlice.actions;

const getState = {
  slots: {
    list: JSON.parse(localStorage.getItem("ParkingSlots")) || [],
  },
};

const store = configureStore({
  reducer: {
    slots: parkingSlice.reducer,
  },
  preloadedState: getState,
});

store.subscribe(() => {
  localStorage.setItem(
    "ParkingSlots",
    JSON.stringify(store.getState().slots.list)
  );
});

export default store;
