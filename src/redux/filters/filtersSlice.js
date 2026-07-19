import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  location: "",
  form: "",
  engine: "",
  transmission: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setLocationFilter(state, action) {
      state.location = action.payload;
    },
    setFormFilter(state, action) {
      state.form = action.payload;
    },
    setEngineFilter(state, action) {
      state.engine = action.payload;
    },
    setTransmissionFilter(state, action) {
      state.transmission = action.payload;
    },
    clearFilters() {
      return initialState;
    },
  },
});

export const {
  setLocationFilter,
  setFormFilter,
  setEngineFilter,
  setTransmissionFilter,
  clearFilters,
} = filtersSlice.actions;

export const filtersReducer = filtersSlice.reducer;
