import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getMakesApi = () => {
  return api.get("/makes");
};
export const getPartsApi = () => {
  return api.get("/parts");
};
export const getListingsApi = () => {
  return api.get("/listings");
};

export const getUsersApi = () => {
  return api.get("/users");
};
