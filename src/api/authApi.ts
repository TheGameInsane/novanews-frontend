import api from "./axios";
import type { User } from "@/types";

export const authApi = {
  register: async (name: string, email: string, password: string) => {
    const { data } = await api.post<{ user: User }>("/auth/register", { name, email, password });
    return data.user;
  },

  login: async (email: string, password: string) => {
    const { data } = await api.post<{ user: User }>("/auth/login", { email, password });
    return data.user;
  },

  getMe: async () => {
    const { data } = await api.get<{ user: User | null }>("/auth/me");
    return data.user;
  },

  logout: async () => {
    await api.post("/auth/logout");
  },

  getGoogleLoginUrl: () => "http://localhost:5000/auth/google",
  getGithubLoginUrl: () => "http://localhost:5000/auth/github",
};
