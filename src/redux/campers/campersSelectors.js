import { createSelector } from "@reduxjs/toolkit";
import {
  selectLocationFilter,
  selectFormFilter,
  selectEngineFilter,
  selectTransmissionFilter,
} from "../filters/selectors.js";

export const selectCampers = (state) => state.campers.items;
export const selectFavoriteIds = (state) => state.campers.favorites || [];
export const selectIsLoading = (state) =>
  state.campers.isLoading || state.campers.loading || false;
export const selectError = (state) => state.campers.error;
export const selectIsFavorite = (camperId) => (state) =>
  selectFavoriteIds(state).includes(String(camperId));

export const selectFilteredCampers = createSelector(
  [
    selectCampers,
    selectLocationFilter,
    selectFormFilter,
    selectEngineFilter,
    selectTransmissionFilter,
  ],
  (campers, location, form, engine, transmission) => {
    if (!Array.isArray(campers)) {
      return [];
    }

    return campers.filter((camper) => {
      if (!camper || !camper.location) return false;

      const matchesLocation = location
        ? camper.location.toLowerCase().includes(location.toLowerCase())
        : true;
      const matchesForm = form ? camper.form === form : true;
      const matchesEngine = engine ? camper.engine === engine : true;
      const matchesTransmission = transmission
        ? camper.transmission === transmission
        : true;

      return (
        matchesLocation && matchesForm && matchesEngine && matchesTransmission
      );
    });
  },
);
