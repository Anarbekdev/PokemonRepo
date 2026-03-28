import { create } from "zustand";
import axios from "axios";

const usePokemonStore = create((set, get) => ({
  pokemonList: [],
  pokemonDetails: {},
  loading: false,
  error: null,

  fetchPokemons: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get("https://pokeapi.co/api/v2/pokemon/");
      set({ pokemonList: response.data.results, loading: false });
    } catch (error) {
      set({ error: "Ошибка", loading: false });
    }
  },

  fetchPokemonDetails: async (url) => {
    if (get().pokemonDetails[url]) return;

    try {
      const response = await axios.get(url);
      set((state) => ({
        pokemonDetails: {
          ...state.pokemonDetails,
          [url]: response.data,
        },
      }));
    } catch (error) {
      console.error("Ошибка:", error);
    }
  },
}));

export default usePokemonStore;
