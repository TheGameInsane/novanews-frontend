export interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  source: string;
  publishedAt: string;
  content?: string;
  author?: string;
}

export interface SavedArticle extends Article {
  _id: string;
  userId: string;
  aiSummary: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: Article[];
}
