import api from "./axios";
import type { NewsResponse } from "@/types";

export const newsApi = {
  getTopHeadlines: async (params: {
    category?: string;
    q?: string;
    page?: number;
    pageSize?: number;
    country?: string;
  }) => {
    const { data } = await api.get<NewsResponse>("/api/news/top-headlines", { params });
    return data;
  },

  searchNews: async (params: { q: string; page?: number; pageSize?: number }) => {
    const { data } = await api.get<NewsResponse>("/api/news/search", { params });
    return data;
  },

  summarizeArticle: async (article: {
    title: string;
    description?: string;
    content?: string;
  }) => {
    const { data } = await api.post<{ summary: string }>("/api/news/summarize", article);
    return data.summary;
  },
};
