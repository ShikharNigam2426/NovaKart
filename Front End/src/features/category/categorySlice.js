import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 'Electronics', // Set the default category as 'Electronics'
}

export const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    updateCategory: (state, action) => {
      state.value = action.payload; // Update the category value
    }
  },
});

export const { updateCategory } = categorySlice.actions;

export default categorySlice.reducer;
