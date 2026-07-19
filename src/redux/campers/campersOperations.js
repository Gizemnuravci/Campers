import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

axios.defaults.baseURL = "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/";

export const fetchCampers = createAsyncThunk(
  "campers/fetchAll",
  async (__, thunkAPI) => {
    try {
      const response = await axios.get("/campers");
      const payload = response?.data;
      const campers = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.items)
          ? payload.items
          : [];

      return campers;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
