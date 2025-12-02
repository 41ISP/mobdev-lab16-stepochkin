import { FC, useEffect, useState } from 'react';
import axios from 'axios';

interface RickAndMortyCharacter {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
}

interface RickAndMortyResponse {
  results: RickAndMortyCharacter[];
}

const RickAndMorty: FC = () => {
  const [characters, setCharacters] = useState<RickAndMortyCharacter[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');

  useEffect(() => {
    getCharacters();
  }, []);

  const getCharacters = () => {
    setLoading(true);
    axios
      .get<RickAndMortyResponse>('https://rickandmortyapi.com/api/character')
      .then((res) => {
        setCharacters(res.data.results);
        setLoading(false);
      });
  };

  const searchCharacter = () => {
    if (search === '') {
      getCharacters();
      return;
    }

    setLoading(true);
    axios
      .get<RickAndMortyResponse>(
        `https://rickandmortyapi.com/api/character/?name=${search}`,
      )
      .then((res) => {
        setCharacters(res.data.results);
        setLoading(false);
      })
      .catch(() => {
        setCharacters([]);
        setLoading(false);
      });
  };

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  return (
    <div className="container">
      <h1 className="page-title">Rick and Morty</h1>

      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Поиск персонажа"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn" onClick={searchCharacter} style={{ marginTop: '10px' }}>
          Найти
        </button>
      </div>

      <div className="card-grid">
        {characters.map((char) => (
          <div key={char.id} className="card">
            <img src={char.image} alt={char.name} />
            <div>
              <h3 className="card-title">{char.name}</h3>
              <p className="card-info">Статус: {char.status}</p>
              <p className="card-info">Вид: {char.species}</p>
              <p className="card-info">Пол: {char.gender}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RickAndMorty;


