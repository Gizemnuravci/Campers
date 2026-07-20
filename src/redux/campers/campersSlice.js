import { createSlice } from "@reduxjs/toolkit";
import { fetchCampers } from "./campersOperations";

const campersSlice = createSlice({
  name: "campers",
  initialState: {
    items: [],
    isLoading: false,
    error: null,
    favorites: [],
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const favoriteId = String(action.payload);
      const isFavorite = state.favorites.includes(favoriteId);

      state.favorites = isFavorite
        ? state.favorites.filter((id) => id !== favoriteId)
        : [...state.favorites, favoriteId];
    },
    initializeFavorites: (state, action) => {
      state.favorites = Array.isArray(action.payload)
        ? action.payload.map((id) => String(id))
        : [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCampers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { toggleFavorite, initializeFavorites } = campersSlice.actions;
export const campersReducer = campersSlice.reducer;
