import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",
  initialState: {
    name: "",
  },
  reducers: {
    changeFilter(state, action) {
      state.name = action.payload;
    },
  },
});

// actions
export const { changeFilter } = filtersSlice.actions;

// selectors
export const selectNameFilter = (state) => state.filters.name;

// reducer
export default filtersSlice.reducer;