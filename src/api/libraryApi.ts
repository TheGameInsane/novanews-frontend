import api from "./axios";
import type { SavedArticle, Article } from "@/types";

export const libraryApi = {
  getSavedArticles: async () => {
    const { data } = await api.get<{ articles: SavedArticle[] }>("/api/library");
    return data.articles;
  },

  saveArticle: async (article: Article & { aiSummary?: string }) => {
    const { data } = await api.post<{ article: SavedArticle }>("/api/library/save", article);
    return data.article;
  },

  removeArticle: async (id: string) => {
    await api.delete(`/api/library/${id}`);
  },

  checkSaved: async (url: string) => {
    const { data } = await api.get<{ saved: boolean; articleId: string | null }>(
      "/api/library/check",
      { params: { url } }
    );
    return data;
  },
};
