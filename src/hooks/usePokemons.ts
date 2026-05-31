import { useEffect, useState } from "react";
import { Pokemon } from "../types/api";
import { getPokemons } from "../services/apiService";

export const usePokemons = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchText, setSearchText] = useState<string>('');

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const data = await getPokemons();
        setPokemons(data);
      } catch (error) {
        setError("Error al cargar los pokemones. Intenta más tarde");
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return { pokemons, loading, error, searchText, setSearchText, filteredPokemons };
};
