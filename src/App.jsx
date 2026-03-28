import { useEffect } from 'react';
import usePokemonStore from './store/zustand'; 
import PokemonCard from './components/PokemonCard';
import './App.css';

function App() {
  const { pokemonList, loading, fetchPokemons } = usePokemonStore();

  useEffect(() => {
    fetchPokemons();
  }, [fetchPokemons]);

  return (
    <div className="container">
      <h1 style={{ color: 'black' }}>Pokemon API</h1>
      
      {loading ? (
        <div className="loader">Загрузка...</div>
      ) : (
        <div className="pokemon-grid">
          {pokemonList.map((pokemon) => (
            <PokemonCard key={pokemon.name} url={pokemon.url} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
