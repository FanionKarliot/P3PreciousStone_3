import api from "./api/api";

export const authService = {
  async register(data: any) {
    const response = await api.post("/register", data);
    return response.data;
  },
};
