import { axiosInstance } from "../api/axiosInstance";
import { Pokemon, PokemonListResponse } from "../types/api";

export const getPokemons = async (): Promise<Pokemon[]> => {
  const response = await axiosInstance.get<PokemonListResponse>('/pokemon?limit=50');
  const list = response.data.results;

  const pokemons = await Promise.all(
    list.map((item) => {
      const id = parseInt(item.url.split('/').filter(Boolean).pop() || '0');
      return getPokemonById(id);
    })
  );

  return pokemons;
};

export const getPokemonById = async (id: number): Promise<Pokemon> => {
  const response = await axiosInstance.get<Pokemon>(`/pokemon/${id}`);
  return response.data;
};
