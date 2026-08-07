import api from "./axios";

export const getMeApi = async () => {
  const response = await api.get("/users/me");
  return response.data;
};