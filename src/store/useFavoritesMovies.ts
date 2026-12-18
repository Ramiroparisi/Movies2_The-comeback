import { create } from 'zustand'

type FavoritesState = {
  favorites: number[]
  toggleFavorite: (id: number) => void
  clearFavorites: () => void
}

export const useFavoritesStore = create<FavoritesState>()((set) => ({
  favorites: [],

  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((favId) => favId !== id)
        : [...state.favorites, id],
    })),

  clearFavorites: () => set({ favorites: [] }),
}))