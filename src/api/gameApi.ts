import { api } from "./client";

export type GameData = {
  id: number,
  title: string,
  category: string,
  rating: number,
  thumbnail: string 
};

export type GameDetail = {
  id: number,
  title: string,
  category: string,
  rating: number,
  description: string,
  features: string[],
  releaseDate: string,
  thumbnail: string,
  screenshot: string[]   
}| null

export type PageLimits = {
  page: number;
  rowPerPage: number;
}

export type GameListResponse = {
  result: GameData[];
  length: number;
  totalPage: number;
}
export type GameDetailResponse = {
  data: GameDetail[];
}

export const gameApi = {
  async postGetList(body: PageLimits): Promise<GameListResponse> {
    const res = await api.post<GameListResponse>("/games", body);
    return res.data;
  },
  async postSearch(keyword: string, pageLimits: PageLimits): Promise<GameListResponse> {
    const res = await api.post<GameListResponse>(`/search?query=${keyword}`, pageLimits);
    return res.data;
  },

  async getById(id: number): Promise<GameDetail> {
    const res = await api.get<GameDetailResponse>(`/games/${id}`);

    return res.data.data[0];
  },
}