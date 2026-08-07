import api from "./axios";

export const testApi = async () => {
  const res = await api.get("/api/v1/problems");
  console.log(res.data);
};