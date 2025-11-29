import { create } from "zustand";
import { gameApi, type GameData, type GameDetail } from "../api/gameApi";

type State = {
  gameData: GameData[];
  currentPage: number;
  totalPage: number;
  loading: boolean;
  error: string | null;

  fetchProductsByPage: (page: number) => Promise<void>;
  fetchSearchProduct: (keyword: string, page: number) => Promise<void>;
  fetchProductDetailById: (id: number) => Promise<GameDetail>;

};
const rowPerPage = 12;
export const useGameStore = create<State>((set, get) => ({
  gameData: [],
  loading: false,
  error: null,
  currentPage: 1,
  totalPage: 0,

  fetchProductsByPage: async (page: number) => {
    set({ loading: true, error: null }); 
    try {
      const data = await gameApi.postGetList({ page: page, rowPerPage: rowPerPage });
      set({ gameData: data.result, currentPage: page, totalPage: data.totalPage, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
  
  fetchSearchProduct: async (keyword: string, page: number) => {
    set({ loading: true, error: null }); 
    try {
      const data = await gameApi.postSearch(keyword, { page: page, rowPerPage: rowPerPage });
      set({ gameData: data.result, currentPage: page, totalPage: data.totalPage, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchProductDetailById: async (id: number) => {
    set({ loading: true, error: null }); 
    try {
      const data = await gameApi.getById(id);
      set({ loading: false });
      return data;
    } catch (err: any) {
      set({ error: err.message, loading: false });
      return err;
    }
  }

}));