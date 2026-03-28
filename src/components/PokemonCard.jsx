import React, { useEffect } from 'react';
import usePokemonStore from '../store/zustand';

const PokemonCard = ({ url }) => {
  const pokemonData = usePokemonStore((state) => state.pokemonDetails[url]);
  const fetchPokemonDetails = usePokemonStore((state) => state.fetchPokemonDetails);

  useEffect(() => {
    fetchPokemonDetails(url);
  }, [url, fetchPokemonDetails]);

  if (!pokemonData) return <div className="card-skeleton">...</div>;

  return (
    <div className="card">
      <div className="img-container">
        <img 
          src={pokemonData.sprites.front_default} 
          alt={pokemonData.name} 
        />
      </div>
      <h3 className="pokemon-name">{pokemonData.name}</h3>
    </div>
  );
};

export default PokemonCard;
