import axios from "axios";

const campersAPI = axios.create({
  baseURL: "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io",
});

export const getCampers = async (id) => {
  const response = await campersAPI.get(`/campers/${id}`);
  return response.data;
};
